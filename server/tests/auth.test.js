import jwt from 'jsonwebtoken';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import app from '../src/app.js';
import { env } from '../src/config/env.js';
import { clearTestDatabase, setupTestDatabase, teardownTestDatabase } from './setup.js';

describe('Authentication API', () => {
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

  it('registers a new user, excludes password hash, and sets an HttpOnly cookie', async () => {
    const res = await request(app).post('/api/auth/register').send(validUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(validUser.email);
    expect(res.body.data.user.password).toBeUndefined();
    expect(res.headers['set-cookie']).toBeDefined();
    expect(res.headers['set-cookie'][0]).toContain('HttpOnly');
  });

  it('rejects duplicate and case-insensitive duplicate email registration with 409', async () => {
    await request(app).post('/api/auth/register').send(validUser);

    const exactDup = await request(app).post('/api/auth/register').send(validUser);
    expect(exactDup.status).toBe(409);

    const caseDup = await request(app).post('/api/auth/register').send({
      ...validUser,
      email: 'TestUser@EXAMPLE.com',
    });
    expect(caseDup.status).toBe(409);
  });

  it('rejects invalid email, missing name, and invalid password with 400', async () => {
    const badEmail = await request(app).post('/api/auth/register').send({
      ...validUser,
      email: 'not-an-email',
    });
    expect(badEmail.status).toBe(400);

    const missingName = await request(app).post('/api/auth/register').send({
      email: validUser.email,
      password: validUser.password,
    });
    expect(missingName.status).toBe(400);

    const shortPassword = await request(app).post('/api/auth/register').send({
      ...validUser,
      password: 'short',
    });
    expect(shortPassword.status).toBe(400);

    const noNumberPassword = await request(app).post('/api/auth/register').send({
      ...validUser,
      password: 'PasswordOnly',
    });
    expect(noNumberPassword.status).toBe(400);
  });

  it('logs in an existing user and excludes password hash from response', async () => {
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

  it('rejects login with incorrect password or unknown email with 401', async () => {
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

  it('returns current user when authenticated and 401 when unauthenticated or expired', async () => {
    const unauthMe = await request(app).get('/api/auth/me');
    expect(unauthMe.status).toBe(401);

    const unauthTasks = await request(app).get('/api/tasks');
    expect(unauthTasks.status).toBe(401);

    const regRes = await request(app).post('/api/auth/register').send(validUser);
    const expiredToken = jwt.sign({ userId: regRes.body.data.user.id }, env.jwtSecret, {
      expiresIn: -10,
    });

    const expiredRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', `token=${expiredToken}`);
    expect(expiredRes.status).toBe(401);
  });

  it('logs out an authenticated user and blocks subsequent access with the logged-out client', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/register').send(validUser);

    const meBefore = await agent.get('/api/auth/me');
    expect(meBefore.status).toBe(200);
    expect(meBefore.body.data.user.email).toBe(validUser.email);

    const logoutRes = await agent.post('/api/auth/logout');
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.body.success).toBe(true);

    const meAfter = await agent.get('/api/auth/me');
    expect(meAfter.status).toBe(401);

    const tasksAfter = await agent.get('/api/tasks');
    expect(tasksAfter.status).toBe(401);
  });
});
