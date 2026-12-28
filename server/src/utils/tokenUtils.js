import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const UNIT_MS = {
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
  w: 7 * 24 * 60 * 60 * 1000,
};

export const parseDurationToMs = (value) => {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return value * 1000;
  }
  if (typeof value !== 'string') return ONE_DAY_MS;

  const trimmed = value.trim().toLowerCase();
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed) * 1000;
  }

  const match = /^(\d+)([smhdw])$/.exec(trimmed);
  if (!match) return ONE_DAY_MS;

  return Number(match[1]) * UNIT_MS[match[2]];
};

export const signAuthToken = (userId) =>
  jwt.sign({ userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: 'lax',
  maxAge: parseDurationToMs(env.jwtExpiresIn),
  path: '/',
});

export const setAuthCookie = (res, userId) => {
  const token = signAuthToken(userId);
  res.cookie('token', token, getAuthCookieOptions());
};

export const clearAuthCookie = (res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    path: '/',
  });
};
