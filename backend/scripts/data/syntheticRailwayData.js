/**
 * Deterministic Synthetic Indian Railway Dataset for RAAHI Backend (Hackathon Demo)
 *
 * NOTE: This dataset is strictly synthetic/mock data created for hackathon demonstration.
 * It does NOT represent live Indian Railways data or use IRCTC APIs.
 *
 * Features:
 * - 32 Major Stations with precise geographic coordinates
 * - 22 Diverse Trains (Vande Bharat, Rajdhani, Shatabdi, Superfast, Express)
 * - Multi-class routes with realistic stops, halts, distances, and fares
 * - Deterministic Seat Inventory for the primary demo date: 25-Aug-2026 (2026-08-25)
 *
 * Scenarios Supported:
 * - SCENARIO A: Direct TATA -> NDLS on 25-Aug-2026 (Multiple direct AC trains available)
 * - SCENARIO B: Direct train 20817 is BOOKED/full, while connecting route TATA -> PRYJ -> NDLS is AVAILABLE
 * - SCENARIO C: Train 22823 & Train 12801 explicitly contain Coach B2 Seat 42 with status AVAILABLE
 */

export const PRIMARY_DEMO_DATE = '2026-08-25';

export const stationsData = [
  {
    code: 'TATA',
    name: 'Tatanagar Junction',
    city: 'Jamshedpur',
    state: 'Jharkhand',
    zone: 'SER',
    location: { type: 'Point', coordinates: [86.2029, 22.7699] },
    platforms: 6,
    amenities: ['Executive Lounge', 'WiFi', 'Food Plaza', 'Waiting Hall', 'Cloak Room', 'Retiring Rooms']
  },
  {
    code: 'NDLS',
    name: 'New Delhi Railway Station',
    city: 'New Delhi',
    state: 'Delhi',
    zone: 'NR',
    location: { type: 'Point', coordinates: [77.2218, 28.6431] },
    platforms: 16,
    amenities: ['Executive Lounge', 'WiFi', 'Food Court', 'Cloak Room', 'Waiting Hall', 'EV Charging']
  },
  {
    code: 'PRYJ',
    name: 'Prayagraj Junction',
    city: 'Prayagraj',
    state: 'Uttar Pradesh',
    zone: 'NCR',
    location: { type: 'Point', coordinates: [81.8349, 25.4484] },
    platforms: 10,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Dormitory', 'Cloak Room']
  },
  {
    code: 'CNB',
    name: 'Kanpur Central',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    zone: 'NCR',
    location: { type: 'Point', coordinates: [80.3541, 26.4547] },
    platforms: 10,
    amenities: ['WiFi', 'Food Court', 'Retiring Rooms', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'DDU',
    name: 'Pt. Deen Dayal Upadhyaya Junction',
    city: 'Mughalsarai',
    state: 'Uttar Pradesh',
    zone: 'ECR',
    location: { type: 'Point', coordinates: [83.1189, 25.2818] },
    platforms: 8,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Retiring Rooms']
  },
  {
    code: 'GAYA',
    name: 'Gaya Junction',
    city: 'Gaya',
    state: 'Bihar',
    zone: 'ECR',
    location: { type: 'Point', coordinates: [84.9994, 24.8029] },
    platforms: 9,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Tourist Help Desk']
  },
  {
    code: 'BKSC',
    name: 'Bokaro Steel City',
    city: 'Bokaro',
    state: 'Jharkhand',
    zone: 'SER',
    location: { type: 'Point', coordinates: [86.1511, 23.6693] },
    platforms: 5,
    amenities: ['WiFi', 'Food Stall', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'RNC',
    name: 'Ranchi Junction',
    city: 'Ranchi',
    state: 'Jharkhand',
    zone: 'SER',
    location: { type: 'Point', coordinates: [85.3346, 23.3512] },
    platforms: 6,
    amenities: ['Executive Lounge', 'WiFi', 'Food Court', 'Waiting Hall']
  },
  {
    code: 'KGP',
    name: 'Kharagpur Junction',
    city: 'Kharagpur',
    state: 'West Bengal',
    zone: 'SER',
    location: { type: 'Point', coordinates: [87.3243, 22.3396] },
    platforms: 12,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Retiring Rooms']
  },
  {
    code: 'HWH',
    name: 'Howrah Junction',
    city: 'Kolkata',
    state: 'West Bengal',
    zone: 'ER',
    location: { type: 'Point', coordinates: [88.3426, 22.5855] },
    platforms: 23,
    amenities: ['Yatri Niwas', 'WiFi', 'Food Plaza', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'CSMT',
    name: 'Chhatrapati Shivaji Maharaj Terminus',
    city: 'Mumbai',
    state: 'Maharashtra',
    zone: 'CR',
    location: { type: 'Point', coordinates: [72.8358, 18.9401] },
    platforms: 18,
    amenities: ['Heritage Lounge', 'Executive Lounge', 'WiFi', 'Food Plaza', 'Waiting Hall']
  },
  {
    code: 'MAS',
    name: 'Chennai Central',
    city: 'Chennai',
    state: 'Tamil Nadu',
    zone: 'SR',
    location: { type: 'Point', coordinates: [80.2757, 13.0827] },
    platforms: 12,
    amenities: ['Executive Lounge', 'AC Dormitory', 'WiFi', 'Food Court', 'Cloak Room']
  },
  {
    code: 'SBC',
    name: 'KSR Bengaluru City',
    city: 'Bengaluru',
    state: 'Karnataka',
    zone: 'SWR',
    location: { type: 'Point', coordinates: [77.5701, 12.9781] },
    platforms: 10,
    amenities: ['Executive Lounge', 'WiFi', 'Food Court', 'AC Waiting Hall', 'Retiring Rooms']
  },
  {
    code: 'HYB',
    name: 'Hyderabad Deccan Nampally',
    city: 'Hyderabad',
    state: 'Telangana',
    zone: 'SCR',
    location: { type: 'Point', coordinates: [78.4682, 17.3926] },
    platforms: 6,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Cloak Room', 'Retiring Rooms']
  },
  {
    code: 'ADI',
    name: 'Ahmedabad Junction',
    city: 'Ahmedabad',
    state: 'Gujarat',
    zone: 'WR',
    location: { type: 'Point', coordinates: [72.6015, 23.0225] },
    platforms: 12,
    amenities: ['Executive Lounge', 'WiFi', 'Food Plaza', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'PUNE',
    name: 'Pune Junction',
    city: 'Pune',
    state: 'Maharashtra',
    zone: 'CR',
    location: { type: 'Point', coordinates: [73.8744, 18.5289] },
    platforms: 6,
    amenities: ['Executive Lounge', 'WiFi', 'Food Court', 'Waiting Hall']
  },
  {
    code: 'BSB',
    name: 'Varanasi Junction',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    zone: 'NR',
    location: { type: 'Point', coordinates: [82.9863, 25.3267] },
    platforms: 9,
    amenities: ['Executive Lounge', 'WiFi', 'Food Plaza', 'Tourist Information Desk', 'Waiting Hall']
  },
  {
    code: 'LKO',
    name: 'Lucknow Charbagh',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    zone: 'NR',
    location: { type: 'Point', coordinates: [80.9238, 26.8322] },
    platforms: 9,
    amenities: ['Executive Lounge', 'WiFi', 'Food Plaza', 'Waiting Hall', 'Retiring Rooms']
  },
  {
    code: 'PNBE',
    name: 'Patna Junction',
    city: 'Patna',
    state: 'Bihar',
    zone: 'ECR',
    location: { type: 'Point', coordinates: [85.1376, 25.6022] },
    platforms: 10,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Retiring Rooms']
  },
  {
    code: 'JP',
    name: 'Jaipur Junction',
    city: 'Jaipur',
    state: 'Rajasthan',
    zone: 'NWR',
    location: { type: 'Point', coordinates: [75.7885, 26.9196] },
    platforms: 8,
    amenities: ['Executive Lounge', 'WiFi', 'Food Court', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'BPL',
    name: 'Bhopal Junction',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    zone: 'WCR',
    location: { type: 'Point', coordinates: [77.4126, 23.2685] },
    platforms: 6,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'ST',
    name: 'Surat',
    city: 'Surat',
    state: 'Gujarat',
    zone: 'WR',
    location: { type: 'Point', coordinates: [72.8411, 21.2052] },
    platforms: 4,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Cloak Room']
  },
  {
    code: 'BRC',
    name: 'Vadodara Junction',
    city: 'Vadodara',
    state: 'Gujarat',
    zone: 'WR',
    location: { type: 'Point', coordinates: [73.1812, 22.3107] },
    platforms: 7,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall', 'Retiring Rooms']
  },
  {
    code: 'KOTA',
    name: 'Kota Junction',
    city: 'Kota',
    state: 'Rajasthan',
    zone: 'WCR',
    location: { type: 'Point', coordinates: [75.8648, 25.2215] },
    platforms: 4,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall']
  },
  {
    code: 'RTM',
    name: 'Ratlam Junction',
    city: 'Ratlam',
    state: 'Madhya Pradesh',
    zone: 'WR',
    location: { type: 'Point', coordinates: [75.0552, 23.3341] },
    platforms: 7,
    amenities: ['WiFi', 'Food Stall', 'Waiting Hall']
  },
  {
    code: 'AGC',
    name: 'Agra Cantt',
    city: 'Agra',
    state: 'Uttar Pradesh',
    zone: 'NCR',
    location: { type: 'Point', coordinates: [78.0098, 27.1585] },
    platforms: 6,
    amenities: ['Executive Lounge', 'WiFi', 'Food Court', 'Tourist Help Desk']
  },
  {
    code: 'GWL',
    name: 'Gwalior Junction',
    city: 'Gwalior',
    state: 'Madhya Pradesh',
    zone: 'NCR',
    location: { type: 'Point', coordinates: [78.1828, 26.2183] },
    platforms: 4,
    amenities: ['WiFi', 'Food Stall', 'Waiting Hall']
  },
  {
    code: 'JHS',
    name: 'VGL Jhansi Junction',
    city: 'Jhansi',
    state: 'Uttar Pradesh',
    zone: 'NCR',
    location: { type: 'Point', coordinates: [78.5583, 25.4484] },
    platforms: 8,
    amenities: ['WiFi', 'Food Plaza', 'Waiting Hall']
  },
  {
    code: 'MYS',
    name: 'Mysuru Junction',
    city: 'Mysuru',
    state: 'Karnataka',
    zone: 'SWR',
    location: { type: 'Point', coordinates: [76.6438, 12.3164] },
    platforms: 6,
    amenities: ['WiFi', 'Food Court', 'Tourist Lounge', 'Waiting Hall']
  },
  {
    code: 'BZA',
    name: 'Vijayawada Junction',
    city: 'Vijayawada',
    state: 'Andhra Pradesh',
    zone: 'SCR',
    location: { type: 'Point', coordinates: [80.6204, 16.5186] },
    platforms: 10,
    amenities: ['Executive Lounge', 'WiFi', 'Food Plaza', 'Waiting Hall']
  },
  {
    code: 'BBS',
    name: 'Bhubaneswar',
    city: 'Bhubaneswar',
    state: 'Odisha',
    zone: 'ECoR',
    location: { type: 'Point', coordinates: [85.8440, 20.2668] },
    platforms: 6,
    amenities: ['Executive Lounge', 'WiFi', 'Food Plaza', 'Waiting Hall']
  },
  {
    code: 'PURI',
    name: 'Puri Terminus',
    city: 'Puri',
    state: 'Odisha',
    zone: 'ECoR',
    location: { type: 'Point', coordinates: [85.8315, 19.8135] },
    platforms: 8,
    amenities: ['Yatri Niwas', 'WiFi', 'Food Court', 'Waiting Hall', 'Cloak Room']
  }
];

export const trainsAndRoutesData = [
  // -------------------------------------------------------------
  // SCENARIO A: Multiple Direct Trains from TATA -> NDLS on 25-Aug-2026 (Tuesday)
  // -------------------------------------------------------------

  // 1. Train 12801: Purushottam Express (PURI -> TATA -> NDLS) - Daily
  {
    train: {
      trainNumber: '12801',
      trainName: 'Purushottam Express',
      trainType: 'Superfast',
      classes: ['1A', '2A', '3A', '3E', 'SL'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 22,
      hasPantry: true
    },
    sourceStationCode: 'PURI',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1865,
    totalDurationMinutes: 1890, // ~31h 30m
    fares: { '1A': 4650, '2A': 2750, '3A': 1890, '3E': 1750, SL: 710 },
    stops: [
      { stopNumber: 1, stationCode: 'PURI', stationName: 'Puri Terminus', city: 'Puri', arrivalTime: null, departureTime: '21:55', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 3 },
      { stopNumber: 2, stationCode: 'BBS', stationName: 'Bhubaneswar', city: 'Bhubaneswar', arrivalTime: '22:55', departureTime: '23:00', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 63, platform: 1 },
      { stopNumber: 3, stationCode: 'KGP', stationName: 'Kharagpur Junction', city: 'Kharagpur', arrivalTime: '03:45', departureTime: '03:50', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 385, platform: 2 },
      { stopNumber: 4, stationCode: 'TATA', stationName: 'Tatanagar Junction', city: 'Jamshedpur', arrivalTime: '06:22', departureTime: '06:32', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 520, platform: 3 },
      { stopNumber: 5, stationCode: 'BKSC', stationName: 'Bokaro Steel City', city: 'Bokaro', arrivalTime: '09:20', departureTime: '09:25', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 670, platform: 1 },
      { stopNumber: 6, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '13:40', departureTime: '13:45', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 875, platform: 1 },
      { stopNumber: 7, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '16:50', departureTime: '17:00', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 1080, platform: 2 },
      { stopNumber: 8, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '19:20', departureTime: '19:30', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 1233, platform: 1 },
      { stopNumber: 9, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '22:00', departureTime: '22:05', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 1427, platform: 1 },
      { stopNumber: 10, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '04:00', departureTime: null, haltMinutes: 0, dayCount: 3, distanceFromSourceKm: 1865, platform: 12 }
    ]
  },

  // 2. Train 22823: Bhubaneswar Tejas Rajdhani Express (BBS -> TATA -> NDLS) - Runs on TUE, THU, FRI, SUN (Contains Coach B2 Seat 42 AVAILABLE!)
  {
    train: {
      trainNumber: '22823',
      trainName: 'Bhubaneswar Tejas Rajdhani Express',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['TUE', 'THU', 'FRI', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'BBS',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1800,
    totalDurationMinutes: 1450, // ~24h 10m (Fast Premium)
    fares: { '1A': 5250, '2A': 3350, '3A': 2450 },
    stops: [
      { stopNumber: 1, stationCode: 'BBS', stationName: 'Bhubaneswar', city: 'Bhubaneswar', arrivalTime: null, departureTime: '09:30', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'KGP', stationName: 'Kharagpur Junction', city: 'Kharagpur', arrivalTime: '13:45', departureTime: '13:50', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 322, platform: 1 },
      { stopNumber: 3, stationCode: 'TATA', stationName: 'Tatanagar Junction', city: 'Jamshedpur', arrivalTime: '15:45', departureTime: '15:55', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 457, platform: 1 },
      { stopNumber: 4, stationCode: 'BKSC', stationName: 'Bokaro Steel City', city: 'Bokaro', arrivalTime: '18:10', departureTime: '18:15', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 607, platform: 1 },
      { stopNumber: 5, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '21:30', departureTime: '21:35', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 812, platform: 1 },
      { stopNumber: 6, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '00:35', departureTime: '00:45', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 1017, platform: 2 },
      { stopNumber: 7, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '02:33', departureTime: '02:35', haltMinutes: 2, dayCount: 2, distanceFromSourceKm: 1170, platform: 1 },
      { stopNumber: 8, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '04:40', departureTime: '04:45', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 1364, platform: 1 },
      { stopNumber: 9, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '09:55', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1800, platform: 1 }
    ]
  },

  // 3. Train 12875: Neelachal Express (PURI -> TATA -> NDLS) - Runs on TUE, FRI, SUN
  {
    train: {
      trainNumber: '12875',
      trainName: 'Neelachal Express',
      trainType: 'Superfast',
      classes: ['2A', '3A', '3E', 'SL', '2S'],
      runsOnDays: ['TUE', 'FRI', 'SUN'],
      totalCoaches: 22,
      hasPantry: true
    },
    sourceStationCode: 'PURI',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1912,
    totalDurationMinutes: 2040,
    fares: { '2A': 2820, '3A': 1950, '3E': 1810, SL: 740, '2S': 440 },
    stops: [
      { stopNumber: 1, stationCode: 'PURI', stationName: 'Puri Terminus', city: 'Puri', arrivalTime: null, departureTime: '11:00', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 4 },
      { stopNumber: 2, stationCode: 'BBS', stationName: 'Bhubaneswar', city: 'Bhubaneswar', arrivalTime: '12:15', departureTime: '12:20', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 63, platform: 2 },
      { stopNumber: 3, stationCode: 'KGP', stationName: 'Kharagpur Junction', city: 'Kharagpur', arrivalTime: '16:50', departureTime: '16:55', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 385, platform: 3 },
      { stopNumber: 4, stationCode: 'TATA', stationName: 'Tatanagar Junction', city: 'Jamshedpur', arrivalTime: '19:25', departureTime: '19:35', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 520, platform: 2 },
      { stopNumber: 5, stationCode: 'BKSC', stationName: 'Bokaro Steel City', city: 'Bokaro', arrivalTime: '22:15', departureTime: '22:20', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 670, platform: 1 },
      { stopNumber: 6, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '02:00', departureTime: '02:05', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 875, platform: 2 },
      { stopNumber: 7, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '05:15', departureTime: '05:25', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 1080, platform: 1 },
      { stopNumber: 8, stationCode: 'BSB', stationName: 'Varanasi Junction', city: 'Varanasi', arrivalTime: '06:10', departureTime: '06:20', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 1100, platform: 4 },
      { stopNumber: 9, stationCode: 'LKO', stationName: 'Lucknow Charbagh', city: 'Lucknow', arrivalTime: '13:10', departureTime: '13:20', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 1400, platform: 3 },
      { stopNumber: 10, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '15:20', departureTime: '15:25', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 1475, platform: 2 },
      { stopNumber: 11, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '21:15', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1912, platform: 11 }
    ]
  },

  // 4. Train 18101: Tatanagar - Jammu Tawi Express (TATA -> NDLS corridor) - Daily
  {
    train: {
      trainNumber: '18101',
      trainName: 'Tata Muri Express',
      trainType: 'Mail/Express',
      classes: ['2A', '3A', 'SL', '2S'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'TATA',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1345,
    totalDurationMinutes: 1740,
    fares: { '2A': 2450, '3A': 1720, SL: 650, '2S': 380 },
    stops: [
      { stopNumber: 1, stationCode: 'TATA', stationName: 'Tatanagar Junction', city: 'Jamshedpur', arrivalTime: null, departureTime: '14:50', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 2 },
      { stopNumber: 2, stationCode: 'RNC', stationName: 'Ranchi Junction', city: 'Ranchi', arrivalTime: '18:15', departureTime: '18:25', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 140, platform: 1 },
      { stopNumber: 3, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '00:10', departureTime: '00:15', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 355, platform: 1 },
      { stopNumber: 4, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '03:10', departureTime: '03:20', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 560, platform: 2 },
      { stopNumber: 5, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '05:40', departureTime: '05:45', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 713, platform: 2 },
      { stopNumber: 6, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '08:35', departureTime: '08:40', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 907, platform: 1 },
      { stopNumber: 7, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '15:20', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1345, platform: 7 }
    ]
  },

  // -------------------------------------------------------------
  // SCENARIO B: Controlled Connecting Route (TATA -> PRYJ -> NDLS)
  // Direct Train 20817 is BOOKED/full, connecting legs have AVAILABLE seats
  // -------------------------------------------------------------

  // 5. Train 20817: Bhubaneswar Rajdhani Special (TATA -> NDLS) - Controlled as BOOKED on demo date
  {
    train: {
      trainNumber: '20817',
      trainName: 'Rajdhani Special (Controlled Full)',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['TUE', 'SAT'],
      totalCoaches: 18,
      hasPantry: true
    },
    sourceStationCode: 'TATA',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1345,
    totalDurationMinutes: 1350,
    fares: { '1A': 5250, '2A': 3350, '3A': 2450 },
    stops: [
      { stopNumber: 1, stationCode: 'TATA', stationName: 'Tatanagar Junction', city: 'Jamshedpur', arrivalTime: null, departureTime: '17:30', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'BKSC', stationName: 'Bokaro Steel City', city: 'Bokaro', arrivalTime: '19:40', departureTime: '19:45', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 150, platform: 1 },
      { stopNumber: 3, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '22:45', departureTime: '22:50', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 355, platform: 1 },
      { stopNumber: 4, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '01:25', departureTime: '01:35', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 560, platform: 1 },
      { stopNumber: 5, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '05:20', departureTime: '05:25', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 907, platform: 1 },
      { stopNumber: 6, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '10:45', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1345, platform: 3 }
    ],
    // Force this train to be BOOKED/REGRET for Scenario B
    isFullyBookedScenario: true
  },

  // 6. Train 18309: TATA -> PRYJ (Connecting Leg 1) - Departs 06:15, Arrives 15:40
  {
    train: {
      trainNumber: '18309',
      trainName: 'Tata Prayagraj Express (Leg 1)',
      trainType: 'Superfast',
      classes: ['2A', '3A', 'SL', '2S'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 18,
      hasPantry: true
    },
    sourceStationCode: 'TATA',
    destinationStationCode: 'PRYJ',
    totalDistanceKm: 713,
    totalDurationMinutes: 565, // ~9h 25m
    fares: { '2A': 1650, '3A': 1180, SL: 430, '2S': 240 },
    stops: [
      { stopNumber: 1, stationCode: 'TATA', stationName: 'Tatanagar Junction', city: 'Jamshedpur', arrivalTime: null, departureTime: '06:15', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'BKSC', stationName: 'Bokaro Steel City', city: 'Bokaro', arrivalTime: '08:35', departureTime: '08:40', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 150, platform: 2 },
      { stopNumber: 3, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '11:45', departureTime: '11:50', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 355, platform: 1 },
      { stopNumber: 4, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '14:05', departureTime: '14:15', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 560, platform: 3 },
      { stopNumber: 5, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '15:40', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 713, platform: 4 }
    ]
  },

  // 7. Train 22435: Vande Bharat Express (PRYJ -> NDLS, Connecting Leg 2) - Departs 16:30, Arrives 23:00 (50 min transfer window at PRYJ!)
  {
    train: {
      trainNumber: '22435',
      trainName: 'Vande Bharat Express (Leg 2)',
      trainType: 'Vande Bharat',
      classes: ['CC', 'EC'],
      runsOnDays: ['TUE', 'WED', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 16,
      hasPantry: true
    },
    sourceStationCode: 'BSB',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 759,
    totalDurationMinutes: 480,
    fares: { CC: 1750, EC: 3300 },
    stops: [
      { stopNumber: 1, stationCode: 'BSB', stationName: 'Varanasi Junction', city: 'Varanasi', arrivalTime: null, departureTime: '15:00', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '16:28', departureTime: '16:30', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 124, platform: 6 },
      { stopNumber: 3, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '18:30', departureTime: '18:32', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 319, platform: 1 },
      { stopNumber: 4, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '23:00', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 759, platform: 16 }
    ]
  },

  // 8. Train 12423: Dibrugarh Rajdhani (PRYJ -> NDLS, Alternate Leg 2) - Departs 17:55, Arrives 04:30
  {
    train: {
      trainNumber: '12423',
      trainName: 'Rajdhani Express (PRYJ -> NDLS)',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'DDU',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 787,
    totalDurationMinutes: 635,
    fares: { '1A': 3200, '2A': 2100, '3A': 1550 },
    stops: [
      { stopNumber: 1, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: null, departureTime: '15:55', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '17:50', departureTime: '17:55', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 153, platform: 1 },
      { stopNumber: 3, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '20:10', departureTime: '20:15', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 347, platform: 1 },
      { stopNumber: 4, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '04:30', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 787, platform: 4 }
    ]
  },

  // -------------------------------------------------------------
  // OTHER FLAGSHIP CORRIDORS (National Connectivity)
  // -------------------------------------------------------------

  // 9. Train 22436: Vande Bharat Express (NDLS -> BSB)
  {
    train: {
      trainNumber: '22436',
      trainName: 'Vande Bharat Express',
      trainType: 'Vande Bharat',
      classes: ['CC', 'EC'],
      runsOnDays: ['TUE', 'WED', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 16,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'BSB',
    totalDistanceKm: 759,
    totalDurationMinutes: 480,
    fares: { CC: 1750, EC: 3300 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '06:00', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 16 },
      { stopNumber: 2, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '10:08', departureTime: '10:10', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 440, platform: 1 },
      { stopNumber: 3, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '12:08', departureTime: '12:10', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 635, platform: 6 },
      { stopNumber: 4, stationCode: 'BSB', stationName: 'Varanasi Junction', city: 'Varanasi', arrivalTime: '14:00', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 759, platform: 1 }
    ]
  },

  // 10. Train 12952: Mumbai Rajdhani (NDLS -> CSMT)
  {
    train: {
      trainNumber: '12952',
      trainName: 'Mumbai Rajdhani Express',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'CSMT',
    totalDistanceKm: 1386,
    totalDurationMinutes: 935,
    fares: { '1A': 4750, '2A': 2950, '3A': 2150 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '16:55', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 3 },
      { stopNumber: 2, stationCode: 'KOTA', stationName: 'Kota Junction', city: 'Kota', arrivalTime: '21:30', departureTime: '21:40', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 466, platform: 1 },
      { stopNumber: 3, stationCode: 'RTM', stationName: 'Ratlam Junction', city: 'Ratlam', arrivalTime: '00:42', departureTime: '00:45', haltMinutes: 3, dayCount: 2, distanceFromSourceKm: 732, platform: 4 },
      { stopNumber: 4, stationCode: 'BRC', stationName: 'Vadodara Junction', city: 'Vadodara', arrivalTime: '03:45', departureTime: '03:55', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 993, platform: 1 },
      { stopNumber: 5, stationCode: 'ST', stationName: 'Surat', city: 'Surat', arrivalTime: '05:13', departureTime: '05:18', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 1123, platform: 2 },
      { stopNumber: 6, stationCode: 'CSMT', stationName: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', arrivalTime: '08:30', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1386, platform: 18 }
    ]
  },

  // 11. Train 12951: Mumbai Rajdhani (CSMT -> NDLS)
  {
    train: {
      trainNumber: '12951',
      trainName: 'Mumbai Rajdhani Express (Up)',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'CSMT',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1386,
    totalDurationMinutes: 940,
    fares: { '1A': 4750, '2A': 2950, '3A': 2150 },
    stops: [
      { stopNumber: 1, stationCode: 'CSMT', stationName: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', arrivalTime: null, departureTime: '17:00', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 18 },
      { stopNumber: 2, stationCode: 'ST', stationName: 'Surat', city: 'Surat', arrivalTime: '19:43', departureTime: '19:48', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 263, platform: 1 },
      { stopNumber: 3, stationCode: 'BRC', stationName: 'Vadodara Junction', city: 'Vadodara', arrivalTime: '21:06', departureTime: '21:16', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 393, platform: 2 },
      { stopNumber: 4, stationCode: 'RTM', stationName: 'Ratlam Junction', city: 'Ratlam', arrivalTime: '00:01', departureTime: '00:04', haltMinutes: 3, dayCount: 2, distanceFromSourceKm: 654, platform: 5 },
      { stopNumber: 5, stationCode: 'KOTA', stationName: 'Kota Junction', city: 'Kota', arrivalTime: '03:15', departureTime: '03:20', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 920, platform: 1 },
      { stopNumber: 6, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '08:40', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1386, platform: 3 }
    ]
  },

  // 12. Train 12302: Howrah Rajdhani (NDLS -> HWH)
  {
    train: {
      trainNumber: '12302',
      trainName: 'Howrah Rajdhani Express',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'HWH',
    totalDistanceKm: 1451,
    totalDurationMinutes: 1035,
    fares: { '1A': 4890, '2A': 3050, '3A': 2250 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '16:50', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 4 },
      { stopNumber: 2, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '21:32', departureTime: '21:37', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 440, platform: 4 },
      { stopNumber: 3, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '23:43', departureTime: '23:45', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 635, platform: 4 },
      { stopNumber: 4, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '01:42', departureTime: '01:52', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 787, platform: 2 },
      { stopNumber: 5, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '03:45', departureTime: '03:48', haltMinutes: 3, dayCount: 2, distanceFromSourceKm: 990, platform: 1 },
      { stopNumber: 6, stationCode: 'HWH', stationName: 'Howrah Junction', city: 'Kolkata', arrivalTime: '09:55', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1451, platform: 9 }
    ]
  },

  // 13. Train 12301: Howrah Rajdhani (HWH -> NDLS)
  {
    train: {
      trainNumber: '12301',
      trainName: 'Howrah Rajdhani Express (Up)',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'HWH',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1451,
    totalDurationMinutes: 1030,
    fares: { '1A': 4890, '2A': 3050, '3A': 2250 },
    stops: [
      { stopNumber: 1, stationCode: 'HWH', stationName: 'Howrah Junction', city: 'Kolkata', arrivalTime: null, departureTime: '16:50', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 9 },
      { stopNumber: 2, stationCode: 'GAYA', stationName: 'Gaya Junction', city: 'Gaya', arrivalTime: '22:15', departureTime: '22:18', haltMinutes: 3, dayCount: 1, distanceFromSourceKm: 461, platform: 1 },
      { stopNumber: 3, stationCode: 'DDU', stationName: 'Pt. Deen Dayal Upadhyaya Junction', city: 'Mughalsarai', arrivalTime: '00:45', departureTime: '00:55', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 664, platform: 1 },
      { stopNumber: 4, stationCode: 'PRYJ', stationName: 'Prayagraj Junction', city: 'Prayagraj', arrivalTime: '02:43', departureTime: '02:45', haltMinutes: 2, dayCount: 2, distanceFromSourceKm: 816, platform: 1 },
      { stopNumber: 5, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '04:50', departureTime: '04:55', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 1011, platform: 1 },
      { stopNumber: 6, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '10:00', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1451, platform: 4 }
    ]
  },

  // 14. Train 12004: Lucknow Shatabdi (NDLS -> LKO)
  {
    train: {
      trainNumber: '12004',
      trainName: 'Lucknow Shatabdi Express',
      trainType: 'Shatabdi',
      classes: ['CC', 'EC', 'EA'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 18,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'LKO',
    totalDistanceKm: 512,
    totalDurationMinutes: 385,
    fares: { CC: 1165, EC: 2125, EA: 2470 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '06:10', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '11:20', departureTime: '11:25', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 440, platform: 1 },
      { stopNumber: 3, stationCode: 'LKO', stationName: 'Lucknow Charbagh', city: 'Lucknow', arrivalTime: '12:35', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 512, platform: 2 }
    ]
  },

  // 15. Train 12003: Lucknow Shatabdi (LKO -> NDLS)
  {
    train: {
      trainNumber: '12003',
      trainName: 'Lucknow Shatabdi Express (Up)',
      trainType: 'Shatabdi',
      classes: ['CC', 'EC', 'EA'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 18,
      hasPantry: true
    },
    sourceStationCode: 'LKO',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 512,
    totalDurationMinutes: 395,
    fares: { CC: 1165, EC: 2125, EA: 2470 },
    stops: [
      { stopNumber: 1, stationCode: 'LKO', stationName: 'Lucknow Charbagh', city: 'Lucknow', arrivalTime: null, departureTime: '15:35', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 2 },
      { stopNumber: 2, stationCode: 'CNB', stationName: 'Kanpur Central', city: 'Kanpur', arrivalTime: '16:50', departureTime: '16:55', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 72, platform: 1 },
      { stopNumber: 3, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '22:10', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 512, platform: 1 }
    ]
  },

  // 16. Train 20608: Vande Bharat Express (MYS -> SBC -> MAS)
  {
    train: {
      trainNumber: '20608',
      trainName: 'Vande Bharat Express',
      trainType: 'Vande Bharat',
      classes: ['CC', 'EC'],
      runsOnDays: ['MON', 'TUE', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 16,
      hasPantry: true
    },
    sourceStationCode: 'MYS',
    destinationStationCode: 'MAS',
    totalDistanceKm: 496,
    totalDurationMinutes: 390,
    fares: { CC: 1200, EC: 2295 },
    stops: [
      { stopNumber: 1, stationCode: 'MYS', stationName: 'Mysuru Junction', city: 'Mysuru', arrivalTime: null, departureTime: '13:05', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'SBC', stationName: 'KSR Bengaluru City', city: 'Bengaluru', arrivalTime: '14:45', departureTime: '14:50', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 138, platform: 7 },
      { stopNumber: 3, stationCode: 'MAS', stationName: 'Chennai Central', city: 'Chennai', arrivalTime: '19:35', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 496, platform: 2 }
    ]
  },

  // 17. Train 20901: Vande Bharat Express (CSMT -> ADI)
  {
    train: {
      trainNumber: '20901',
      trainName: 'Vande Bharat Express',
      trainType: 'Vande Bharat',
      classes: ['CC', 'EC'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
      totalCoaches: 16,
      hasPantry: true
    },
    sourceStationCode: 'CSMT',
    destinationStationCode: 'ADI',
    totalDistanceKm: 491,
    totalDurationMinutes: 315,
    fares: { CC: 1365, EC: 2485 },
    stops: [
      { stopNumber: 1, stationCode: 'CSMT', stationName: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', arrivalTime: null, departureTime: '06:00', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 15 },
      { stopNumber: 2, stationCode: 'ST', stationName: 'Surat', city: 'Surat', arrivalTime: '08:35', departureTime: '08:38', haltMinutes: 3, dayCount: 1, distanceFromSourceKm: 263, platform: 1 },
      { stopNumber: 3, stationCode: 'BRC', stationName: 'Vadodara Junction', city: 'Vadodara', arrivalTime: '09:56', departureTime: '09:59', haltMinutes: 3, dayCount: 1, distanceFromSourceKm: 392, platform: 2 },
      { stopNumber: 4, stationCode: 'ADI', stationName: 'Ahmedabad Junction', city: 'Ahmedabad', arrivalTime: '11:15', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 491, platform: 1 }
    ]
  },

  // 18. Train 22692: Bengaluru Rajdhani (NDLS -> SBC)
  {
    train: {
      trainNumber: '22692',
      trainName: 'Bengaluru Rajdhani Express',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 21,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'SBC',
    totalDistanceKm: 2365,
    totalDurationMinutes: 1980,
    fares: { '1A': 6200, '2A': 3900, '3A': 2850 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '20:45', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 5 },
      { stopNumber: 2, stationCode: 'AGC', stationName: 'Agra Cantt', city: 'Agra', arrivalTime: '23:00', departureTime: '23:05', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 195, platform: 1 },
      { stopNumber: 3, stationCode: 'JHS', stationName: 'VGL Jhansi Junction', city: 'Jhansi', arrivalTime: '02:15', departureTime: '02:23', haltMinutes: 8, dayCount: 2, distanceFromSourceKm: 410, platform: 2 },
      { stopNumber: 4, stationCode: 'BPL', stationName: 'Bhopal Junction', city: 'Bhopal', arrivalTime: '05:55', departureTime: '06:05', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 707, platform: 1 },
      { stopNumber: 5, stationCode: 'HYB', stationName: 'Hyderabad Deccan Nampally', city: 'Hyderabad', arrivalTime: '17:10', departureTime: '17:25', haltMinutes: 15, dayCount: 2, distanceFromSourceKm: 1530, platform: 1 },
      { stopNumber: 6, stationCode: 'SBC', stationName: 'KSR Bengaluru City', city: 'Bengaluru', arrivalTime: '05:45', departureTime: null, haltMinutes: 0, dayCount: 3, distanceFromSourceKm: 2365, platform: 8 }
    ]
  },

  // 19. Train 12434: Chennai Rajdhani (NDLS -> MAS)
  {
    train: {
      trainNumber: '12434',
      trainName: 'Chennai Rajdhani Express',
      trainType: 'Rajdhani',
      classes: ['1A', '2A', '3A'],
      runsOnDays: ['WED', 'FRI'],
      totalCoaches: 20,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'MAS',
    totalDistanceKm: 2175,
    totalDurationMinutes: 1710,
    fares: { '1A': 5850, '2A': 3650, '3A': 2650 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '15:35', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 6 },
      { stopNumber: 2, stationCode: 'AGC', stationName: 'Agra Cantt', city: 'Agra', arrivalTime: '17:30', departureTime: '17:32', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 195, platform: 1 },
      { stopNumber: 3, stationCode: 'GWL', stationName: 'Gwalior Junction', city: 'Gwalior', arrivalTime: '18:53', departureTime: '18:55', haltMinutes: 2, dayCount: 1, distanceFromSourceKm: 313, platform: 1 },
      { stopNumber: 4, stationCode: 'JHS', stationName: 'VGL Jhansi Junction', city: 'Jhansi', arrivalTime: '20:10', departureTime: '20:15', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 410, platform: 2 },
      { stopNumber: 5, stationCode: 'BPL', stationName: 'Bhopal Junction', city: 'Bhopal', arrivalTime: '23:30', departureTime: '23:40', haltMinutes: 10, dayCount: 1, distanceFromSourceKm: 707, platform: 1 },
      { stopNumber: 6, stationCode: 'BZA', stationName: 'Vijayawada Junction', city: 'Vijayawada', arrivalTime: '14:20', departureTime: '14:35', haltMinutes: 15, dayCount: 2, distanceFromSourceKm: 1745, platform: 6 },
      { stopNumber: 7, stationCode: 'MAS', stationName: 'Chennai Central', city: 'Chennai', arrivalTime: '20:05', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 2175, platform: 3 }
    ]
  },

  // 20. Train 12626: Kerala Superfast Express (NDLS -> MAS)
  {
    train: {
      trainNumber: '12626',
      trainName: 'Kerala Superfast Express',
      trainType: 'Superfast',
      classes: ['2A', '3A', '3E', 'SL', '2S'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 24,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'MAS',
    totalDistanceKm: 2175,
    totalDurationMinutes: 1980,
    fares: { '2A': 2850, '3A': 1950, '3E': 1800, SL: 760, '2S': 430 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '20:10', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 3 },
      { stopNumber: 2, stationCode: 'AGC', stationName: 'Agra Cantt', city: 'Agra', arrivalTime: '22:20', departureTime: '22:25', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 195, platform: 1 },
      { stopNumber: 3, stationCode: 'GWL', stationName: 'Gwalior Junction', city: 'Gwalior', arrivalTime: '00:03', departureTime: '00:05', haltMinutes: 2, dayCount: 2, distanceFromSourceKm: 313, platform: 1 },
      { stopNumber: 4, stationCode: 'JHS', stationName: 'VGL Jhansi Junction', city: 'Jhansi', arrivalTime: '01:30', departureTime: '01:38', haltMinutes: 8, dayCount: 2, distanceFromSourceKm: 410, platform: 2 },
      { stopNumber: 5, stationCode: 'BPL', stationName: 'Bhopal Junction', city: 'Bhopal', arrivalTime: '05:20', departureTime: '05:25', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 707, platform: 1 },
      { stopNumber: 6, stationCode: 'BZA', stationName: 'Vijayawada Junction', city: 'Vijayawada', arrivalTime: '22:15', departureTime: '22:30', haltMinutes: 15, dayCount: 2, distanceFromSourceKm: 1745, platform: 7 },
      { stopNumber: 7, stationCode: 'MAS', stationName: 'Chennai Central', city: 'Chennai', arrivalTime: '05:10', departureTime: null, haltMinutes: 0, dayCount: 3, distanceFromSourceKm: 2175, platform: 4 }
    ]
  },

  // 21. Train 12002: Bhopal Shatabdi Express (NDLS -> BPL)
  {
    train: {
      trainNumber: '12002',
      trainName: 'Bhopal Shatabdi Express',
      trainType: 'Shatabdi',
      classes: ['CC', 'EC'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 18,
      hasPantry: true
    },
    sourceStationCode: 'NDLS',
    destinationStationCode: 'BPL',
    totalDistanceKm: 707,
    totalDurationMinutes: 515,
    fares: { CC: 1540, EC: 2795 },
    stops: [
      { stopNumber: 1, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: null, departureTime: '06:00', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 2 },
      { stopNumber: 2, stationCode: 'AGC', stationName: 'Agra Cantt', city: 'Agra', arrivalTime: '07:50', departureTime: '07:55', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 195, platform: 1 },
      { stopNumber: 3, stationCode: 'GWL', stationName: 'Gwalior Junction', city: 'Gwalior', arrivalTime: '09:23', departureTime: '09:28', haltMinutes: 5, dayCount: 1, distanceFromSourceKm: 313, platform: 1 },
      { stopNumber: 4, stationCode: 'JHS', stationName: 'VGL Jhansi Junction', city: 'Jhansi', arrivalTime: '10:45', departureTime: '10:53', haltMinutes: 8, dayCount: 1, distanceFromSourceKm: 410, platform: 1 },
      { stopNumber: 5, stationCode: 'BPL', stationName: 'Bhopal Junction', city: 'Bhopal', arrivalTime: '14:35', departureTime: null, haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 707, platform: 1 }
    ]
  },

  // 22. Train 11078: Jhelum Express (PUNE -> NDLS)
  {
    train: {
      trainNumber: '11078',
      trainName: 'Jhelum Express',
      trainType: 'Superfast',
      classes: ['2A', '3A', 'SL', '2S'],
      runsOnDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      totalCoaches: 22,
      hasPantry: true
    },
    sourceStationCode: 'PUNE',
    destinationStationCode: 'NDLS',
    totalDistanceKm: 1550,
    totalDurationMinutes: 1650,
    fares: { '2A': 2350, '3A': 1620, SL: 610, '2S': 365 },
    stops: [
      { stopNumber: 1, stationCode: 'PUNE', stationName: 'Pune Junction', city: 'Pune', arrivalTime: null, departureTime: '17:20', haltMinutes: 0, dayCount: 1, distanceFromSourceKm: 0, platform: 1 },
      { stopNumber: 2, stationCode: 'BPL', stationName: 'Bhopal Junction', city: 'Bhopal', arrivalTime: '06:45', departureTime: '06:55', haltMinutes: 10, dayCount: 2, distanceFromSourceKm: 843, platform: 2 },
      { stopNumber: 3, stationCode: 'JHS', stationName: 'VGL Jhansi Junction', city: 'Jhansi', arrivalTime: '10:50', departureTime: '10:58', haltMinutes: 8, dayCount: 2, distanceFromSourceKm: 1135, platform: 1 },
      { stopNumber: 4, stationCode: 'GWL', stationName: 'Gwalior Junction', city: 'Gwalior', arrivalTime: '12:13', departureTime: '12:15', haltMinutes: 2, dayCount: 2, distanceFromSourceKm: 1237, platform: 2 },
      { stopNumber: 5, stationCode: 'AGC', stationName: 'Agra Cantt', city: 'Agra', arrivalTime: '14:00', departureTime: '14:05', haltMinutes: 5, dayCount: 2, distanceFromSourceKm: 1355, platform: 2 },
      { stopNumber: 6, stationCode: 'NDLS', stationName: 'New Delhi Railway Station', city: 'New Delhi', arrivalTime: '20:50', departureTime: null, haltMinutes: 0, dayCount: 2, distanceFromSourceKm: 1550, platform: 6 }
    ]
  }
];

/**
 * Deterministic coach configurations per class type
 */
export const coachConfigs = {
  '1A': [{ coach: 'H1', seats: 24, berths: ['LOWER', 'UPPER'] }],
  '2A': [
    { coach: 'A1', seats: 48, berths: ['LOWER', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] },
    { coach: 'A2', seats: 48, berths: ['LOWER', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] }
  ],
  '3A': [
    { coach: 'B1', seats: 64, berths: ['LOWER', 'MIDDLE', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] },
    { coach: 'B2', seats: 64, berths: ['LOWER', 'MIDDLE', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] },
    { coach: 'B3', seats: 64, berths: ['LOWER', 'MIDDLE', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] }
  ],
  '3E': [
    { coach: 'M1', seats: 72, berths: ['LOWER', 'MIDDLE', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] }
  ],
  'SL': [
    { coach: 'S1', seats: 72, berths: ['LOWER', 'MIDDLE', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] },
    { coach: 'S2', seats: 72, berths: ['LOWER', 'MIDDLE', 'UPPER', 'SIDE_LOWER', 'SIDE_UPPER'] }
  ],
  'CC': [
    { coach: 'C1', seats: 78, berths: ['WINDOW', 'AISLE', 'MIDDLE_SEAT'] },
    { coach: 'C2', seats: 78, berths: ['WINDOW', 'AISLE', 'MIDDLE_SEAT'] }
  ],
  'EC': [
    { coach: 'E1', seats: 52, berths: ['WINDOW', 'AISLE'] }
  ],
  'EA': [
    { coach: 'EA1', seats: 45, berths: ['WINDOW', 'AISLE'] }
  ],
  '2S': [
    { coach: 'D1', seats: 108, berths: ['WINDOW', 'AISLE', 'MIDDLE_SEAT'] }
  ]
};

/**
 * Deterministically generate Seat documents for a train on a given journeyDate
 * @param {ObjectId} trainId - Mongoose ObjectId of the train
 * @param {Array<string>} classes - Array of supported classes
 * @param {string|Date} journeyDateStr - e.g. '2026-08-25'
 * @param {boolean} isFullyBookedScenario - If true, all seats are set to BOOKED (for Scenario B)
 * @returns {Array<Object>} Deterministic Seat documents
 */
export const generateDeterministicSeats = (trainId, classes, journeyDateStr, isFullyBookedScenario = false) => {
  const seats = [];
  const journeyDate = new Date(journeyDateStr);
  journeyDate.setHours(0, 0, 0, 0);

  for (const classType of classes) {
    const coachList = coachConfigs[classType] || [];

    for (const coachDef of coachList) {
      for (let sNum = 1; sNum <= coachDef.seats; sNum++) {
        const berthType = coachDef.berths[(sNum - 1) % coachDef.berths.length];

        let status = 'AVAILABLE';

        if (isFullyBookedScenario) {
          status = 'BOOKED';
        } else {
          // Scenario C requirement: Coach B2 Seat 42 MUST ALWAYS be AVAILABLE
          if (coachDef.coach === 'B2' && sNum === 42) {
            status = 'AVAILABLE';
          } else {
            // Deterministic pattern based on seat number (e.g. seats with sNum % 5 === 0 are booked)
            if (sNum % 5 === 0) {
              status = 'BOOKED';
            } else if (sNum % 7 === 0) {
              status = 'HELD';
            } else {
              status = 'AVAILABLE';
            }
          }
        }

        seats.push({
          trainId,
          journeyDate,
          coach: coachDef.coach,
          seatNumber: sNum,
          classType,
          berthType,
          status,
          heldUntil: status === 'HELD' ? new Date(journeyDate.getTime() + 15 * 60000) : null
        });
      }
    }
  }

  return seats;
};
