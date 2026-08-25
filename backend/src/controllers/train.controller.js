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
 *   source       - Station code (e.g. TATA)
 *   destination  - Station code (e.g. NDLS)
 *   date         - Travel date in YYYY-MM-DD format (e.g. 2026-08-25)
 *   class        - Coach class alias (e.g. AC3, 3A, SL, SLEEPER, CC)
 */
export const searchTrainsHandler = async (req, res) => {
  try {
    // 1. Validate and normalize query parameters
    const { isValid, errors, normalized } = validateTrainSearchQuery(req.query);

    if (!isValid) {
      return sendError(res, 400, 'INVALID_REQUEST', 'One or more query parameters are invalid.', errors);
    }

    const { sourceCode, destinationCode, journeyDate, journeyDateStr, classType } = normalized;

    // 2. Delegate to service layer
    const { sourceStation, destinationStation, results, meta } = await searchTrains({
      sourceCode,
      destinationCode,
      journeyDate,
      classType
    });

    // 3. Handle no results case
    if (results.length === 0) {
      return sendError(
        res,
        404,
        'NO_TRAINS_FOUND',
        `No trains found from ${sourceCode} to ${destinationCode} on ${journeyDateStr} in class ${classType}.`,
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
          source: sourceCode,
          destination: destinationCode,
          date: journeyDateStr,
          classType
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

    // 6. Catch-all for unexpected server errors
    console.error('[TrainController] Unexpected error in searchTrainsHandler:', error);
    return sendError(res, 500, 'SERVER_ERROR', 'An unexpected error occurred. Please try again later.');
  }
};
