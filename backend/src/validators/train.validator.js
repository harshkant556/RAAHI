import { resolveClass } from '../utils/classAliases.js';

/**
 * Validate and normalize query parameters for GET /api/v1/trains/search
 *
 * Returns { isValid, errors, normalized } where normalized contains
 * sanitized versions of all params ready for use in the service layer.
 *
 * @param {Object} query - Express req.query
 * @returns {{ isValid: boolean, errors: string[], normalized: Object|null }}
 */
export const validateTrainSearchQuery = (query) => {
  const errors = [];
  const { source, destination, date, class: classParam } = query;

  // 1. Source station code
  if (!source || typeof source !== 'string' || source.trim().length === 0) {
    errors.push('Query parameter "source" is required and must be a valid station code.');
  }

  // 2. Destination station code
  if (!destination || typeof destination !== 'string' || destination.trim().length === 0) {
    errors.push('Query parameter "destination" is required and must be a valid station code.');
  }

  // 3. Source !== Destination
  if (
    source && destination &&
    source.trim().toUpperCase() === destination.trim().toUpperCase()
  ) {
    errors.push('Source and destination station codes must not be the same.');
  }

  // 4. Date — must be a valid ISO date string (YYYY-MM-DD)
  let parsedDate = null;
  if (!date || typeof date !== 'string' || date.trim().length === 0) {
    errors.push('Query parameter "date" is required in YYYY-MM-DD format.');
  } else {
    parsedDate = new Date(date.trim());
    if (isNaN(parsedDate.getTime())) {
      errors.push(`Query parameter "date" is not a valid date. Received: "${date}". Expected format: YYYY-MM-DD.`);
      parsedDate = null;
    } else {
      // Normalize to midnight UTC to prevent timezone drift
      parsedDate.setHours(0, 0, 0, 0);
    }
  }

  // 5. Class — resolve aliases
  let resolvedClass = null;
  if (!classParam || typeof classParam !== 'string' || classParam.trim().length === 0) {
    errors.push(
      'Query parameter "class" is required. Accepted values: 1A, 2A, 3A, AC3, 3E, SL, SLEEPER, CC, EC, EA, 2S.'
    );
  } else {
    resolvedClass = resolveClass(classParam.trim());
    if (!resolvedClass) {
      errors.push(
        `Query parameter "class" value "${classParam}" is not recognized. ` +
        'Accepted values: 1A, 2A, 3A, AC3, 3E, SL, SLEEPER, CC, EC, EA, 2S.'
      );
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors, normalized: null };
  }

  return {
    isValid: true,
    errors: [],
    normalized: {
      sourceCode: source.trim().toUpperCase(),
      destinationCode: destination.trim().toUpperCase(),
      journeyDate: parsedDate,
      journeyDateStr: date.trim(),
      classType: resolvedClass
    }
  };
};
