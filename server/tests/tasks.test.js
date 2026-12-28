import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import app from '../src/app.js';
import { clearTestDatabase, setupTestDatabase, teardownTestDatabase } from './setup.js';

const registerAndGetAgent = async (name, email) => {
  const agent = request.agent(app);
  const res = await agent.post('/api/auth/register').send({
    name,
    email,
    password: 'Password123',
  });
  return { agent, user: res.body.data.user };
};

describe('Tasks API', () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  beforeEach(async () => {
    await clearTestDatabase();
  });

  afterAll(async () => {
    await teardownTestDatabase();
  });

  it('handles full task CRUD lifecycle including defaults and 404 on deleted or nonexistent IDs', async () => {
    const { agent } = await registerAndGetAgent('Alice', 'alice@example.com');

    const defaultCreate = await agent.post('/api/tasks').send({
      title: 'Default fields task',
      dueDate: '2026-12-30',
    });
    expect(defaultCreate.status).toBe(201);
    expect(defaultCreate.body.data.task.status).toBe('todo');
    expect(defaultCreate.body.data.task.priority).toBe('medium');
    expect(defaultCreate.body.data.task.description).toBe('');

    const taskId = defaultCreate.body.data.task._id;

    const listRes = await agent.get('/api/tasks');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.tasks).toHaveLength(1);

    const singleRes = await agent.get(`/api/tasks/${taskId}`);
    expect(singleRes.status).toBe(200);
    expect(singleRes.body.data.task.title).toBe('Default fields task');

    const updateRes = await agent.patch(`/api/tasks/${taskId}`).send({
      title: 'Updated task title',
      status: 'in_progress',
      priority: 'high',
      dueDate: '2027-01-15',
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.task.title).toBe('Updated task title');
    expect(updateRes.body.data.task.status).toBe('in_progress');
    expect(updateRes.body.data.task.priority).toBe('high');
    expect(updateRes.body.data.task.dueDate).toBe('2027-01-15T00:00:00.000Z');

    const deleteRes = await agent.delete(`/api/tasks/${taskId}`);
    expect(deleteRes.status).toBe(200);

    const afterDeleteRes = await agent.get(`/api/tasks/${taskId}`);
    expect(afterDeleteRes.status).toBe(404);

    const validNonexistentId = new mongoose.Types.ObjectId().toString();
    const nonexistentRes = await agent.get(`/api/tasks/${validNonexistentId}`);
    expect(nonexistentRes.status).toBe(404);

    const invalidIdRes = await agent.get('/api/tasks/not-a-valid-object-id');
    expect(invalidIdRes.status).toBe(400);
  });

  it('enforces field validation, boundary lengths, leap years, and payload types', async () => {
    const { agent } = await registerAndGetAgent('Bob', 'bob@example.com');

    expect((await agent.post('/api/tasks').send({ title: '', dueDate: '2026-12-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: '   ', dueDate: '2026-12-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 12345, dueDate: '2026-12-30' })).status).toBe(400);

    const title120 = 'A'.repeat(120);
    const desc1000 = 'B'.repeat(1000);
    const boundaryOk = await agent.post('/api/tasks').send({
      title: title120,
      description: desc1000,
      dueDate: '2024-02-29',
    });
    expect(boundaryOk.status).toBe(201);
    const createdId = boundaryOk.body.data.task._id;

    expect((await agent.post('/api/tasks').send({ title: 'A'.repeat(121), dueDate: '2026-12-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 'Valid', description: 'B'.repeat(1001), dueDate: '2026-12-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 'Valid', status: 'archived', dueDate: '2026-12-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 'Valid', priority: 'urgent', dueDate: '2026-12-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 'Valid' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 'Valid', dueDate: '2026-02-30' })).status).toBe(400);
    expect((await agent.post('/api/tasks').send({ title: 'Valid', dueDate: '2025-02-29' })).status).toBe(400);

    const emptyPatch = await agent.patch(`/api/tasks/${createdId}`).send({});
    expect(emptyPatch.status).toBe(400);
  });

  it('supports exact, partial, case-insensitive, regex-escaped search, combined filters, sorting, and pagination', async () => {
    const { agent } = await registerAndGetAgent('Clara', 'clara@example.com');

    const seedTasks = [
      { title: 'Alpha [API] (v2)? review', status: 'todo', priority: 'high', dueDate: '2026-12-29' },
      { title: 'Beta integration', status: 'in_progress', priority: 'medium', dueDate: '2026-12-27' },
      { title: 'Design system tokens', status: 'todo', priority: 'high', dueDate: '2026-12-25' },
      { title: 'Deploy production build', status: 'completed', priority: 'low', dueDate: '2026-12-31' },
      { title: 'Design onboarding modal', status: 'completed', priority: 'high', dueDate: '2026-12-25' },
    ];

    for (const task of seedTasks) {
      await agent.post('/api/tasks').send(task);
    }

    expect((await agent.get('/api/tasks?search=Design system tokens')).body.data.tasks).toHaveLength(1);
    expect((await agent.get('/api/tasks?search=design')).body.data.tasks).toHaveLength(2);
    expect((await agent.get('/api/tasks?search=[API] (v2)?')).body.data.tasks).toHaveLength(1);
    expect((await agent.get('/api/tasks?search=nonexistent_xyz')).body.data.tasks).toHaveLength(0);

    expect((await agent.get('/api/tasks?status=todo&priority=high')).body.data.tasks).toHaveLength(2);
    expect((await agent.get('/api/tasks?search=design&status=completed&priority=high')).body.data.tasks).toHaveLength(1);

    const asc1 = await agent.get('/api/tasks?sort=asc');
    const asc2 = await agent.get('/api/tasks?sort=asc');
    expect(asc1.body.data.tasks[0].dueDate).toBe('2026-12-25T00:00:00.000Z');
    expect(asc1.body.data.tasks.map((t) => t._id)).toEqual(asc2.body.data.tasks.map((t) => t._id));

    const desc = await agent.get('/api/tasks?sort=desc');
    expect(desc.body.data.tasks[0].dueDate).toBe('2026-12-31T00:00:00.000Z');

    const page1 = await agent.get('/api/tasks?sort=asc&page=1&limit=2');
    const page2 = await agent.get('/api/tasks?sort=asc&page=2&limit=2');
    const page3 = await agent.get('/api/tasks?sort=asc&page=3&limit=2');
    const pageBeyond = await agent.get('/api/tasks?sort=asc&page=4&limit=2');

    expect(page1.body.data.tasks).toHaveLength(2);
    expect(page2.body.data.tasks).toHaveLength(2);
    expect(page3.body.data.tasks).toHaveLength(1);
    expect(pageBeyond.body.data.tasks).toHaveLength(0);
    expect(page1.body.data.pagination).toEqual({
      page: 1,
      limit: 2,
      totalItems: 5,
      totalPages: 3,
    });

    expect((await agent.get('/api/tasks?page=0')).status).toBe(400);
    expect((await agent.get('/api/tasks?limit=0')).status).toBe(400);
    expect((await agent.get('/api/tasks?limit=51')).status).toBe(400);
    expect((await agent.get('/api/tasks?limit=50')).status).toBe(200);
  });

  it('updates aggregation summary counts accurately across create, status change, and delete', async () => {
    const { agent } = await registerAndGetAgent('Dan', 'dan@example.com');

    expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
      total: 0,
      todo: 0,
      inProgress: 0,
      completed: 0,
    });

    const t1 = await agent.post('/api/tasks').send({ title: 'T1', status: 'todo', dueDate: '2026-12-28' });
    await agent.post('/api/tasks').send({ title: 'T2', status: 'in_progress', dueDate: '2026-12-29' });

    expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
      total: 2,
      todo: 1,
      inProgress: 1,
      completed: 0,
    });

    await agent.patch(`/api/tasks/${t1.body.data.task._id}`).send({ status: 'completed' });
    expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
      total: 2,
      todo: 0,
      inProgress: 1,
      completed: 1,
    });

    await agent.delete(`/api/tasks/${t1.body.data.task._id}`);
    expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
      total: 1,
      todo: 0,
      inProgress: 1,
      completed: 0,
    });
  });

  it('enforces strict user isolation across CRUD, search, pagination, summary, and ownership', async () => {
    const { agent: agentA, user: userA } = await registerAndGetAgent('User A', 'usera@example.com');
    const { agent: agentB, user: userB } = await registerAndGetAgent('User B', 'userb@example.com');

    const taskARes = await agentA.post('/api/tasks').send({
      title: 'Shared keyword alpha',
      status: 'todo',
      dueDate: '2026-12-30',
      user: userB.id,
    });
    expect(taskARes.status).toBe(201);
    expect(taskARes.body.data.task.user).toBe(userA.id);
    const taskAId = taskARes.body.data.task._id;

    const taskBRes = await agentB.post('/api/tasks').send({
      title: 'Shared keyword beta',
      status: 'completed',
      dueDate: '2026-12-30',
    });
    const taskBId = taskBRes.body.data.task._id;

    expect((await agentA.get('/api/tasks')).body.data.tasks.map((t) => t._id)).toEqual([taskAId]);
    expect((await agentB.get('/api/tasks')).body.data.tasks.map((t) => t._id)).toEqual([taskBId]);

    const searchA = await agentA.get('/api/tasks?search=Shared');
    expect(searchA.body.data.tasks).toHaveLength(1);
    expect(searchA.body.data.pagination.totalItems).toBe(1);

    expect((await agentA.get(`/api/tasks/${taskBId}`)).status).toBe(404);
    expect((await agentA.patch(`/api/tasks/${taskBId}`).send({ title: 'Hacked' })).status).toBe(404);
    expect((await agentA.delete(`/api/tasks/${taskBId}`)).status).toBe(404);

    expect((await agentA.get('/api/tasks/summary')).body.data).toEqual({
      total: 1,
      todo: 1,
      inProgress: 0,
      completed: 0,
    });

    const patchOwnership = await agentA.patch(`/api/tasks/${taskAId}`).send({
      title: 'Updated title',
      user: userB.id,
    });
    expect(patchOwnership.status).toBe(200);
    expect(patchOwnership.body.data.task.user).toBe(userA.id);
  });
});
