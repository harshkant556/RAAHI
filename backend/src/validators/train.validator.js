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
  const { source, destination, date, class: classParam } = query || {};

  // 1. Source station code / name
  if (!source || typeof source !== 'string' || source.trim().length === 0) {
    errors.push('Query parameter "source" is required.');
  }

  // 2. Destination station code / name
  if (!destination || typeof destination !== 'string' || destination.trim().length === 0) {
    errors.push('Query parameter "destination" is required.');
  }

  // 3. Source !== Destination
  if (
    source && destination &&
    typeof source === 'string' && typeof destination === 'string' &&
    source.trim().toUpperCase() === destination.trim().toUpperCase()
  ) {
    errors.push('Source and destination station codes must not be the same.');
  }

  // 4. Date — must be a valid ISO date string in YYYY-MM-DD format
  let parsedDate = null;
  let normalizedDateStr = null;
  if (!date || typeof date !== 'string' || date.trim().length === 0) {
    errors.push('Query parameter "date" is required in YYYY-MM-DD format.');
  } else {
    const trimmedDate = date.trim();
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(trimmedDate)) {
      errors.push(`Query parameter "date" is not in valid format. Received: "${date}". Expected format: YYYY-MM-DD.`);
    } else {
      const [year, month, day] = trimmedDate.split('-').map(Number);
      parsedDate = new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0));

      if (
        parsedDate.getUTCFullYear() !== year ||
        parsedDate.getUTCMonth() !== month - 1 ||
        parsedDate.getUTCDate() !== day
      ) {
        errors.push(`Query parameter "date" "${date}" is not a valid calendar date.`);
        parsedDate = null;
      } else {
        normalizedDateStr = trimmedDate;
      }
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
      sourceQuery: source.trim(),
      destinationQuery: destination.trim(),
      journeyDate: parsedDate,
      journeyDateStr: normalizedDateStr,
      classType: resolvedClass
    }
  };
};
