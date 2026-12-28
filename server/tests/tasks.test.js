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

  it('creates, fetches, updates, and deletes a task for the authenticated user', async () => {
    const { agent } = await registerAndGetAgent('Alice', 'alice@example.com');

    const createRes = await agent.post('/api/tasks').send({
      title: 'Design API schema',
      description: 'Define Mongoose models and Zod validators',
      status: 'todo',
      priority: 'high',
      dueDate: '2026-12-30',
    });

    expect(createRes.status).toBe(201);
    expect(createRes.body.data.task.title).toBe('Design API schema');
    expect(createRes.body.data.task.dueDate).toBe('2026-12-30T00:00:00.000Z');
    const taskId = createRes.body.data.task._id;

    const listRes = await agent.get('/api/tasks');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.tasks).toHaveLength(1);
    expect(listRes.body.data.pagination.totalItems).toBe(1);

    const singleRes = await agent.get(`/api/tasks/${taskId}`);
    expect(singleRes.status).toBe(200);
    expect(singleRes.body.data.task._id).toBe(taskId);

    const updateRes = await agent.patch(`/api/tasks/${taskId}`).send({
      status: 'completed',
      priority: 'low',
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.task.status).toBe('completed');
    expect(updateRes.body.data.task.priority).toBe('low');

    const deleteRes = await agent.delete(`/api/tasks/${taskId}`);
    expect(deleteRes.status).toBe(200);

    const afterDeleteRes = await agent.get(`/api/tasks/${taskId}`);
    expect(afterDeleteRes.status).toBe(404);
  });

  it('rejects invalid task title, status, priority, and due date', async () => {
    const { agent } = await registerAndGetAgent('Bob', 'bob@example.com');

    const emptyTitle = await agent.post('/api/tasks').send({
      title: '   ',
      dueDate: '2026-12-30',
    });
    expect(emptyTitle.status).toBe(400);

    const badStatus = await agent.post('/api/tasks').send({
      title: 'Valid title',
      status: 'archived',
      dueDate: '2026-12-30',
    });
    expect(badStatus.status).toBe(400);

    const badPriority = await agent.post('/api/tasks').send({
      title: 'Valid title',
      priority: 'urgent',
      dueDate: '2026-12-30',
    });
    expect(badPriority.status).toBe(400);

    const badDate = await agent.post('/api/tasks').send({
      title: 'Valid title',
      dueDate: '2026-02-30',
    });
    expect(badDate.status).toBe(400);
  });

  it('supports search, status filter, priority filter, combined filters, sorting, and pagination', async () => {
    const { agent } = await registerAndGetAgent('Clara', 'clara@example.com');

    const seedTasks = [
      { title: 'Alpha design review', status: 'todo', priority: 'high', dueDate: '2026-12-29' },
      { title: 'Beta API integration', status: 'in_progress', priority: 'medium', dueDate: '2026-12-27' },
      { title: 'Design system tokens', status: 'todo', priority: 'high', dueDate: '2026-12-25' },
      { title: 'Deploy production build', status: 'completed', priority: 'low', dueDate: '2026-12-31' },
      { title: 'Design onboarding modal', status: 'completed', priority: 'high', dueDate: '2026-12-26' },
    ];

    for (const task of seedTasks) {
      await agent.post('/api/tasks').send(task);
    }

    const searchRes = await agent.get('/api/tasks?search=design');
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.tasks).toHaveLength(3);

    const statusRes = await agent.get('/api/tasks?status=todo');
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.data.tasks).toHaveLength(2);

    const priorityRes = await agent.get('/api/tasks?priority=high');
    expect(priorityRes.status).toBe(200);
    expect(priorityRes.body.data.tasks).toHaveLength(3);

    const combinedRes = await agent.get('/api/tasks?search=design&status=todo&priority=high');
    expect(combinedRes.status).toBe(200);
    expect(combinedRes.body.data.tasks).toHaveLength(2);

    const ascRes = await agent.get('/api/tasks?sort=asc');
    expect(ascRes.body.data.tasks[0].dueDate).toBe('2026-12-25T00:00:00.000Z');

    const descRes = await agent.get('/api/tasks?sort=desc');
    expect(descRes.body.data.tasks[0].dueDate).toBe('2026-12-31T00:00:00.000Z');

    const page1 = await agent.get('/api/tasks?sort=asc&page=1&limit=2');
    expect(page1.body.data.tasks).toHaveLength(2);
    expect(page1.body.data.pagination).toEqual({
      page: 1,
      limit: 2,
      totalItems: 5,
      totalPages: 3,
    });

    const page3 = await agent.get('/api/tasks?sort=asc&page=3&limit=2');
    expect(page3.body.data.tasks).toHaveLength(1);
  });

  it('returns accurate aggregation summary counts and zero counts for new users', async () => {
    const { agent } = await registerAndGetAgent('Dan', 'dan@example.com');

    const emptySummary = await agent.get('/api/tasks/summary');
    expect(emptySummary.status).toBe(200);
    expect(emptySummary.body.data).toEqual({
      total: 0,
      todo: 0,
      inProgress: 0,
      completed: 0,
    });

    await agent.post('/api/tasks').send({ title: 'T1', status: 'todo', dueDate: '2026-12-28' });
    await agent.post('/api/tasks').send({ title: 'T2', status: 'todo', dueDate: '2026-12-29' });
    await agent.post('/api/tasks').send({ title: 'T3', status: 'in_progress', dueDate: '2026-12-30' });
    await agent.post('/api/tasks').send({ title: 'T4', status: 'completed', dueDate: '2026-12-31' });

    const summary = await agent.get('/api/tasks/summary');
    expect(summary.status).toBe(200);
    expect(summary.body.data).toEqual({
      total: 4,
      todo: 2,
      inProgress: 1,
      completed: 1,
    });
  });

  it('enforces strict user isolation and prevents ownership tampering', async () => {
    const { agent: agentA, user: userA } = await registerAndGetAgent('User A', 'usera@example.com');
    const { agent: agentB, user: userB } = await registerAndGetAgent('User B', 'userb@example.com');

    const taskBRes = await agentB.post('/api/tasks').send({
      title: 'User B private task',
      status: 'todo',
      priority: 'high',
      dueDate: '2026-12-30',
    });
    const taskBId = taskBRes.body.data.task._id;

    const readAttempt = await agentA.get(`/api/tasks/${taskBId}`);
    expect(readAttempt.status).toBe(404);

    const updateAttempt = await agentA.patch(`/api/tasks/${taskBId}`).send({ title: 'Hacked' });
    expect(updateAttempt.status).toBe(404);

    const deleteAttempt = await agentA.delete(`/api/tasks/${taskBId}`);
    expect(deleteAttempt.status).toBe(404);

    const summaryA = await agentA.get('/api/tasks/summary');
    expect(summaryA.body.data.total).toBe(0);

    const createWithFakeUser = await agentA.post('/api/tasks').send({
      title: 'Attempt ownership spoof',
      dueDate: '2026-12-30',
      user: userB.id,
    });
    expect(createWithFakeUser.status).toBe(201);
    expect(createWithFakeUser.body.data.task.user).toBe(userA.id);

    const taskAId = createWithFakeUser.body.data.task._id;
    const patchOwnership = await agentA.patch(`/api/tasks/${taskAId}`).send({
      title: 'Updated title',
      user: userB.id,
    });
    expect(patchOwnership.status).toBe(200);
    expect(patchOwnership.body.data.task.user).toBe(userA.id);
  });

  it('returns 400 for invalid MongoDB ObjectId', async () => {
    const { agent } = await registerAndGetAgent('Eve', 'eve@example.com');

    const res = await agent.get('/api/tasks/not-a-valid-object-id');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
