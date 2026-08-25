/**
 * RAAHI Standard API Response Formatter
 * All API responses must go through these helpers to guarantee a consistent contract with the frontend.
 */

/**
 * Send a successful API response.
 * @param {Response} res - Express response object
 * @param {number} statusCode - HTTP status code (default 200)
 * @param {string} message - Human-readable success message
 * @param {*} data - The response payload (DTO or array of DTOs)
 * @param {Object} [meta] - Optional pagination / metadata object
 */
export const sendSuccess = (res, statusCode = 200, message, data, meta = null) => {
  const body = {
    success: true,
    message,
    data
  };

  if (meta) {
    body.meta = meta;
  }

  return res.status(statusCode).json(body);
};

/**
 * Send an error API response.
 * @param {Response} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} errorCode - Machine-readable error code (e.g. 'STATION_NOT_FOUND')
 * @param {string} message - Human-readable error message
 * @param {*} [details] - Optional additional error details
 */
export const sendError = (res, statusCode, errorCode, message, details = null) => {
  const body = {
    success: false,
    errorCode,
    message
  };

  if (details) {
    body.details = details;
  }

  return res.status(statusCode).json(body);
};
