import { validateTrainSearchQuery } from '../validators/train.validator.js';
import { searchTrains } from '../services/train.service.js';
import { sendSuccess, sendError } from '../utils/response.js';

/**
 * GET /api/v1/trains/search
 *
 * Search for direct trains between a source and destination station
 * on a given date for a requested coach class.
 *
 * Query Params:
 *   source       - Station code or alias/city (e.g. TATA, JAMSHEDPUR)
 *   destination  - Station code or alias/city (e.g. NDLS, DELHI)
 *   date         - Travel date in YYYY-MM-DD format (e.g. 2026-08-25)
 *   class        - Coach class alias (e.g. AC3, 3A, SL, SLEEPER, CC, 1A, 2A)
 */
export const searchTrainsHandler = async (req, res) => {
  try {
    // 1. Validate and normalize query parameters
    const { isValid, errors, normalized } = validateTrainSearchQuery(req.query);

    if (!isValid) {
      return sendError(res, 400, 'INVALID_REQUEST', 'One or more query parameters are invalid.', errors);
    }

    const { sourceQuery, destinationQuery, journeyDate, journeyDateStr, classType } = normalized;

    // 2. Delegate to service layer
    const { sourceStation, destinationStation, results, meta } = await searchTrains({
      sourceQuery,
      destinationQuery,
      journeyDate,
      classType
    });

    // 3. Handle no results case
    if (results.length === 0) {
      return sendError(
        res,
        404,
        'NO_TRAINS_FOUND',
        `No trains found from ${sourceStation.name} (${sourceStation.code}) to ${destinationStation.name} (${destinationStation.code}) on ${journeyDateStr} in class ${classType}.`,
        {
          source: sourceStation,
          destination: destinationStation,
          ...meta
        }
      );
    }

    // 4. Return frontend-ready response
    return sendSuccess(
      res,
      200,
      `Found ${results.length} train(s) from ${sourceStation.city} to ${destinationStation.city}.`,
      {
        query: {
          source: sourceStation.code,
          destination: destinationStation.code,
          date: journeyDateStr,
          class: classType
        },
        sourceStation,
        destinationStation,
        trains: results
      },
      meta
    );
  } catch (error) {
    // 5. Handle known service-layer errors
    if (error.code === 'STATION_NOT_FOUND') {
      return sendError(
        res,
        404,
        'STATION_NOT_FOUND',
        error.message,
        { field: error.field }
      );
    }

    if (error.code === 'INVALID_REQUEST') {
      return sendError(
        res,
        400,
        'INVALID_REQUEST',
        error.message,
        error.field ? { field: error.field } : null
      );
    }

    if (error.code === 'NO_TRAINS_FOUND') {
      return sendError(
        res,
        404,
        'NO_TRAINS_FOUND',
        error.message
      );
    }

    // 6. Catch-all for unexpected server errors
    console.error('[TrainController] Unexpected error in searchTrainsHandler:', error);
    return sendError(res, 500, 'SERVER_ERROR', 'An unexpected error occurred. Please try again later.');
  }
};
