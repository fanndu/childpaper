/**
 * Async error wrapper for Express routes
 * Catches errors in async route handlers and passes them to error middleware
 */
export const asyncWrapper = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
