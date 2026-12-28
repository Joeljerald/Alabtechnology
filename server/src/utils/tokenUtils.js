import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signAuthToken = (userId) =>
  jwt.sign({ userId }, env.jwtSecret, { expiresIn: env.sessionSeconds });

export const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: 'lax',
  maxAge: env.sessionSeconds * 1000,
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
