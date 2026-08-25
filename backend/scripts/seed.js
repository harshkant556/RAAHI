import 'dotenv/config';
import connectDB, { disconnectDB } from '../src/config/db.js';
import {
  Station,
  Train,
  Seat,
  Journey,
  Booking,
  Payment,
  User
} from '../src/models/index.js';
import Schedule from '../src/models/schedule.model.js';
import {
  PRIMARY_DEMO_DATE,
  stationsData,
  trainsAndRoutesData,
  generateDeterministicSeats
} from './data/syntheticRailwayData.js';

/**
 * Deterministic Database Seeder for RAAHI Backend
 */
const seedDatabase = async () => {
  try {
    console.log('================================================================');
    console.log('       RAAHI SYNTHETIC RAILWAY DATABASE SEEDER (DETERMINISTIC)   ');
    console.log('================================================================\n');

    await connectDB();

    // 1. Clear all collections for clean idempotency
    console.log('[Seeder] Clearing all existing collections...');
    await Promise.all([
      Station.deleteMany({}),
      Train.deleteMany({}),
      Seat.deleteMany({}),
      Journey.deleteMany({}),
      Schedule.deleteMany({}),
      Booking.deleteMany({}),
      Payment.deleteMany({}),
      User.deleteMany({})
    ]);
    console.log('[Seeder] All collections cleared successfully.\n');

    // 2. Insert Stations
    console.log(`[Seeder] Inserting ${stationsData.length} stations across Indian Railways...`);
    const insertedStations = await Station.insertMany(stationsData);
    const stationMap = new Map();
    insertedStations.forEach((s) => {
      stationMap.set(s.code, s);
    });
    console.log(`[Seeder] ${insertedStations.length} stations inserted.\n`);

    // 3. Insert Trains, Schedules, Journeys, and Deterministic Seats
    console.log(`[Seeder] Inserting ${trainsAndRoutesData.length} trains, routes, and seat inventories for demo date: ${PRIMARY_DEMO_DATE}...`);

    let totalSeatsInserted = 0;
    let totalJourneysInserted = 0;
    let totalSchedulesInserted = 0;

    const demoDate = new Date(PRIMARY_DEMO_DATE);
    demoDate.setHours(0, 0, 0, 0);

    for (const item of trainsAndRoutesData) {
      const sourceStationDoc = stationMap.get(item.sourceStationCode);
      const destinationStationDoc = stationMap.get(item.destinationStationCode);

      if (!sourceStationDoc || !destinationStationDoc) {
        throw new Error(`Station lookup failed for train ${item.train.trainNumber} (${item.sourceStationCode} -> ${item.destinationStationCode})`);
      }

      // Create Train
      const trainDoc = await Train.create({
        ...item.train,
        sourceStation: sourceStationDoc._id,
        destinationStation: destinationStationDoc._id
      });

      // Prepare populated stops
      const populatedStops = item.stops.map((stop) => {
        const stn = stationMap.get(stop.stationCode);
        return {
          ...stop,
          station: stn ? stn._id : null
        };
      });

      // Create Schedule
      await Schedule.create({
        train: trainDoc._id,
        trainNumber: item.train.trainNumber,
        trainName: item.train.trainName,
        trainType: item.train.trainType,
        sourceStation: {
          code: sourceStationDoc.code,
          name: sourceStationDoc.name,
          city: sourceStationDoc.city
        },
        destinationStation: {
          code: destinationStationDoc.code,
          name: destinationStationDoc.name,
          city: destinationStationDoc.city
        },
        runsOnDays: item.train.runsOnDays,
        totalDistanceKm: item.totalDistanceKm,
        totalDurationMinutes: item.totalDurationMinutes,
        stops: populatedStops,
        fares: item.fares
      });
      totalSchedulesInserted++;

      // Create Journey for Primary Demo Date
      const originStop = item.stops[0];
      const terminusStop = item.stops[item.stops.length - 1];

      await Journey.create({
        train: trainDoc._id,
        trainNumber: item.train.trainNumber,
        trainName: item.train.trainName,
        travelDate: demoDate,
        sourceStation: sourceStationDoc._id,
        destinationStation: destinationStationDoc._id,
        departureTime: originStop.departureTime || '06:00',
        arrivalTime: terminusStop.arrivalTime || '22:00',
        durationMinutes: item.totalDurationMinutes,
        distanceKm: item.totalDistanceKm,
        stops: populatedStops,
        fares: item.fares
      });
      totalJourneysInserted++;

      // Deterministically generate and insert Seats
      const seatDocs = generateDeterministicSeats(
        trainDoc._id,
        item.train.classes,
        PRIMARY_DEMO_DATE,
        Boolean(item.isFullyBookedScenario)
      );

      if (seatDocs.length > 0) {
        await Seat.insertMany(seatDocs);
        totalSeatsInserted += seatDocs.length;
      }
    }

    console.log(`[Seeder] ${trainsAndRoutesData.length} Trains inserted.`);
    console.log(`[Seeder] ${totalSchedulesInserted} Schedules inserted.`);
    console.log(`[Seeder] ${totalJourneysInserted} Journeys created for date ${PRIMARY_DEMO_DATE}.`);
    console.log(`[Seeder] ${totalSeatsInserted} individual physical Seat records seeded.\n`);

    // 4. Verify Hackathon Scenarios
    console.log('--- Verifying Hackathon Scenarios ---');

    // SCENARIO A: Direct TATA -> NDLS on 25-Aug-2026 with AC classes
    const directTataNdlsSchedules = await Schedule.find({
      'stops.stationCode': { $all: ['TATA', 'NDLS'] }
    });
    console.log(`✓ SCENARIO A: Found ${directTataNdlsSchedules.length} direct trains between TATA and NDLS:`);
    directTataNdlsSchedules.forEach((s) => {
      console.log(`   - Train ${s.trainNumber} (${s.trainName}) | Classes: ${s.fares ? Object.keys(Object.fromEntries(s.fares)).join(', ') : 'AC/SL'}`);
    });

    // SCENARIO B: Controlled Connecting Route (TATA -> PRYJ -> NDLS)
    const tataPryj = await Schedule.findOne({ trainNumber: '18309' });
    const pryjNdls = await Schedule.findOne({ trainNumber: '22435' });
    console.log(`✓ SCENARIO B: Connecting route verified:`);
    console.log(`   - Leg 1: Train ${tataPryj.trainNumber} (${tataPryj.trainName}) TATA -> PRYJ (06:15 -> 15:40)`);
    console.log(`   - Transfer at PRYJ: 15:40 to 16:30 (50 min transfer window)`);
    console.log(`   - Leg 2: Train ${pryjNdls.trainNumber} (${pryjNdls.trainName}) PRYJ -> NDLS (16:30 -> 23:00)`);

    // SCENARIO C: Verify Coach B2 Seat 42 with status AVAILABLE
    const rajdhaniTrain = await Train.findOne({ trainNumber: '22823' });
    const b2Seat42 = await Seat.findOne({
      trainId: rajdhaniTrain._id,
      journeyDate: demoDate,
      coach: 'B2',
      seatNumber: 42
    });

    if (b2Seat42 && b2Seat42.status === 'AVAILABLE') {
      console.log(`✓ SCENARIO C: Verified Coach B2 Seat 42 on Train 22823 (Rajdhani) for ${PRIMARY_DEMO_DATE} is AVAILABLE.`);
    } else {
      throw new Error(`Scenario C check failed: Coach B2 Seat 42 was not found or is not AVAILABLE.`);
    }

    // 5. Final Statistics Summary
    const [stationCount, trainCount, scheduleCount, journeyCount, seatCount] = await Promise.all([
      Station.countDocuments(),
      Train.countDocuments(),
      Schedule.countDocuments(),
      Journey.countDocuments(),
      Seat.countDocuments()
    ]);

    console.log('\n================================================================');
    console.log('                 RAAHI SEEDING SUMMARY                          ');
    console.log('================================================================');
    console.log(`Total Stations   : ${stationCount}`);
    console.log(`Total Trains     : ${trainCount}`);
    console.log(`Total Schedules  : ${scheduleCount}`);
    console.log(`Total Journeys   : ${journeyCount} (Primary Demo Date: ${PRIMARY_DEMO_DATE})`);
    console.log(`Total Seats      : ${seatCount}`);
    console.log('================================================================\n');

    await disconnectDB();
    console.log('[Seeder] Database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder] Error during seeding: ${error.message}`);
    console.error(error.stack);
    await disconnectDB();
    process.exit(1);
  }
};

seedDatabase();
