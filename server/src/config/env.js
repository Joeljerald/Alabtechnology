import dotenv from 'dotenv';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

const jwtSecret = process.env.JWT_SECRET?.trim();
if (!jwtSecret) {
  throw new Error('Set JWT_SECRET in server/.env or the environment. See README for setup.');
}

const secondsPerUnit = { s: 1, m: 60, h: 3600, d: 86400, w: 604800 };

// Normalize once. A unitless string would otherwise be interpreted as milliseconds by JWT.
export const parseSessionSeconds = (value = '1d') => {
  const match = /^(\d+)([smhdw]?)$/.exec(value.trim().toLowerCase());
  const seconds = match ? Number(match[1]) * secondsPerUnit[match[2] || 's'] : 0;
  if (!Number.isSafeInteger(seconds * 1000) || seconds <= 0 ||
      !Number.isFinite(new Date(Date.now() + seconds * 1000).getTime())) {
    throw new Error('Invalid JWT_EXPIRES_IN. Use positive seconds or a duration such as 30m, 1h or 7d.');
  }
  return seconds;
};

export const env = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/taskvector',
  jwtSecret,
  sessionSeconds: parseSessionSeconds(process.env.JWT_EXPIRES_IN),
  clientUrl: (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, ''),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction,
};
