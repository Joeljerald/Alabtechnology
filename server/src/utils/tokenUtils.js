import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export const signAuthToken = (userId) =>
  jwt.sign({ userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: 'lax',
  maxAge: ONE_DAY_MS,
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
