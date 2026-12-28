import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Defense-in-depth CSRF protection for HttpOnly cookie authentication:
 * validates the Origin header on state-changing requests when supplied by browsers.
 */
export const csrfProtection = (req, _res, next) => {
  if (!STATE_CHANGING_METHODS.has(req.method)) {
    return next();
  }

  const origin = req.headers.origin;
  if (origin && origin !== env.clientUrl) {
    return next(new ApiError(403, 'Cross-origin request blocked'));
  }

  next();
};
