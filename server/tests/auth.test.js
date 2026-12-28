import jwt from 'jsonwebtoken';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import app from '../src/app.js';
import { env } from '../src/config/env.js';
import { getAuthCookieOptions, parseDurationToMs } from '../src/utils/tokenUtils.js';
import { clearTestDatabase, setupTestDatabase, teardownTestDatabase } from './setup.js';

describe('Authentication', () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  beforeEach(async () => {
    await clearTestDatabase();
  });

  afterAll(async () => {
    await teardownTestDatabase();
  });

  const validUser = {
    name: 'Test User',
    email: 'testuser@example.com',
    password: 'Password123',
  };

  describe('Registration', () => {
    it('should register a user with valid input and set an HttpOnly cookie', async () => {
      const res = await request(app).post('/api/auth/register').send(validUser);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(validUser.email);
      expect(res.body.data.user.password).toBeUndefined();
      expect(res.headers['set-cookie']).toBeDefined();
      expect(res.headers['set-cookie'][0]).toContain('HttpOnly');
    });

    it('should reject duplicate and case-insensitive duplicate email addresses', async () => {
      await request(app).post('/api/auth/register').send(validUser);

      const exactDup = await request(app).post('/api/auth/register').send(validUser);
      expect(exactDup.status).toBe(409);

      const caseDup = await request(app).post('/api/auth/register').send({
        ...validUser,
        email: 'TestUser@EXAMPLE.com',
      });
      expect(caseDup.status).toBe(409);
    });

    it.each([
      ['invalid email', { ...validUser, email: 'not-an-email' }],
      ['missing name', { email: validUser.email, password: validUser.password }],
      ['short password', { ...validUser, password: 'short' }],
      ['password without digits', { ...validUser, password: 'PasswordOnly' }],
    ])('should reject registration with %s', async (_label, payload) => {
      const res = await request(app).post('/api/auth/register').send(payload);
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('Login', () => {
    it('should log in an existing user and exclude password hash', async () => {
      await request(app).post('/api/auth/register').send(validUser);

      const res = await request(app).post('/api/auth/login').send({
        email: validUser.email,
        password: validUser.password,
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(validUser.email);
      expect(res.body.data.user.password).toBeUndefined();
      expect(res.headers['set-cookie']).toBeDefined();
    });

    it('should reject incorrect password and unknown email with 401', async () => {
      await request(app).post('/api/auth/register').send(validUser);

      const wrongPass = await request(app).post('/api/auth/login').send({
        email: validUser.email,
        password: 'WrongPassword123',
      });
      expect(wrongPass.status).toBe(401);

      const unknownEmail = await request(app).post('/api/auth/login').send({
        email: 'nobody@example.com',
        password: validUser.password,
      });
      expect(unknownEmail.status).toBe(401);
    });
  });

  describe('Session & Logout', () => {
    it('should reject unauthenticated requests to protected endpoints', async () => {
      expect((await request(app).get('/api/auth/me')).status).toBe(401);
      expect((await request(app).get('/api/tasks')).status).toBe(401);
    });

    it('should reject an expired authentication token', async () => {
      const regRes = await request(app).post('/api/auth/register').send(validUser);
      const expiredToken = jwt.sign({ userId: regRes.body.data.user.id }, env.jwtSecret, {
        expiresIn: -10,
      });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Cookie', `token=${expiredToken}`);
      expect(res.status).toBe(401);
    });

    it('should clear the auth cookie on logout and block subsequent requests', async () => {
      const agent = request.agent(app);
      await agent.post('/api/auth/register').send(validUser);

      const meBefore = await agent.get('/api/auth/me');
      expect(meBefore.status).toBe(200);
      expect(meBefore.body.data.user.email).toBe(validUser.email);

      const logoutRes = await agent.post('/api/auth/logout');
      expect(logoutRes.status).toBe(200);

      expect((await agent.get('/api/auth/me')).status).toBe(401);
      expect((await agent.get('/api/tasks')).status).toBe(401);
    });

    it('should align auth cookie maxAge with JWT_EXPIRES_IN duration strings', () => {
      expect(parseDurationToMs('1d')).toBe(24 * 60 * 60 * 1000);
      expect(parseDurationToMs('7d')).toBe(7 * 24 * 60 * 60 * 1000);
      expect(parseDurationToMs('12h')).toBe(12 * 60 * 60 * 1000);
      expect(parseDurationToMs('30m')).toBe(30 * 60 * 1000);
      expect(parseDurationToMs('3600')).toBe(3600 * 1000);
      expect(getAuthCookieOptions().maxAge).toBe(parseDurationToMs(env.jwtExpiresIn));
    });
  });
});
