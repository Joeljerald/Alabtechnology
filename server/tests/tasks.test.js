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

  describe('Task CRUD', () => {
    it('should create a task with default status, priority, and description', async () => {
      const { agent } = await registerAndGetAgent('Alice', 'alice@example.com');

      const res = await agent.post('/api/tasks').send({
        title: 'Default fields task',
        dueDate: '2026-12-30',
      });

      expect(res.status).toBe(201);
      expect(res.body.data.task.status).toBe('todo');
      expect(res.body.data.task.priority).toBe('medium');
      expect(res.body.data.task.description).toBe('');
    });

    it('should fetch, update, and delete an owned task', async () => {
      const { agent } = await registerAndGetAgent('Alice', 'alice@example.com');

      const created = await agent.post('/api/tasks').send({
        title: 'Initial task',
        dueDate: '2026-12-30',
      });
      const taskId = created.body.data.task._id;

      const listRes = await agent.get('/api/tasks');
      expect(listRes.status).toBe(200);
      expect(listRes.body.data.tasks).toHaveLength(1);

      const singleRes = await agent.get(`/api/tasks/${taskId}`);
      expect(singleRes.status).toBe(200);
      expect(singleRes.body.data.task.title).toBe('Initial task');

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
      expect((await agent.get(`/api/tasks/${taskId}`)).status).toBe(404);
    });

    it('should return 400 for invalid ObjectId and 404 for nonexistent ObjectId', async () => {
      const { agent } = await registerAndGetAgent('Alice', 'alice@example.com');
      const validNonexistentId = new mongoose.Types.ObjectId().toString();

      expect((await agent.get('/api/tasks/not-a-valid-object-id')).status).toBe(400);
      expect((await agent.get(`/api/tasks/${validNonexistentId}`)).status).toBe(404);
    });
  });

  describe('Task validation', () => {
    it.each([
      ['empty title', { title: '', dueDate: '2026-12-30' }],
      ['whitespace-only title', { title: '   ', dueDate: '2026-12-30' }],
      ['non-string title', { title: 12345, dueDate: '2026-12-30' }],
      ['title longer than 120 characters', { title: 'A'.repeat(121), dueDate: '2026-12-30' }],
      ['description longer than 1000 characters', { title: 'Valid', description: 'B'.repeat(1001), dueDate: '2026-12-30' }],
      ['invalid status', { title: 'Valid', status: 'archived', dueDate: '2026-12-30' }],
      ['invalid priority', { title: 'Valid', priority: 'urgent', dueDate: '2026-12-30' }],
      ['missing due date', { title: 'Valid' }],
      ['invalid calendar date', { title: 'Valid', dueDate: '2026-02-30' }],
      ['non-leap-year Feb 29', { title: 'Valid', dueDate: '2025-02-29' }],
    ])('should reject creation with %s', async (_label, payload) => {
      const { agent } = await registerAndGetAgent('Bob', 'bob@example.com');
      const res = await agent.post('/api/tasks').send(payload);
      expect(res.status).toBe(400);
    });

    it('should accept exact boundary lengths, leap-year date, and reject empty updates', async () => {
      const { agent } = await registerAndGetAgent('Bob', 'bob@example.com');

      const boundaryOk = await agent.post('/api/tasks').send({
        title: 'A'.repeat(120),
        description: 'B'.repeat(1000),
        dueDate: '2024-02-29',
      });
      expect(boundaryOk.status).toBe(201);

      const emptyPatch = await agent.patch(`/api/tasks/${boundaryOk.body.data.task._id}`).send({});
      expect(emptyPatch.status).toBe(400);
    });
  });

  describe('Task queries', () => {
    const seedSampleTasks = async (agent) => {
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
    };

    it('should search by exact, partial, case-insensitive, and regex-escaped title', async () => {
      const { agent } = await registerAndGetAgent('Clara', 'clara@example.com');
      await seedSampleTasks(agent);

      expect((await agent.get('/api/tasks?search=Design system tokens')).body.data.tasks).toHaveLength(1);
      expect((await agent.get('/api/tasks?search=design')).body.data.tasks).toHaveLength(2);
      expect((await agent.get('/api/tasks?search=[API] (v2)?')).body.data.tasks).toHaveLength(1);
      expect((await agent.get('/api/tasks?search=nonexistent_xyz')).body.data.tasks).toHaveLength(0);
    });

    it('should filter tasks by status, priority, and combined search/filters', async () => {
      const { agent } = await registerAndGetAgent('Clara', 'clara@example.com');
      await seedSampleTasks(agent);

      expect((await agent.get('/api/tasks?status=todo&priority=high')).body.data.tasks).toHaveLength(2);
      expect((await agent.get('/api/tasks?search=design&status=completed&priority=high')).body.data.tasks).toHaveLength(1);
    });

    it('should sort deterministically by due date ascending and descending', async () => {
      const { agent } = await registerAndGetAgent('Clara', 'clara@example.com');
      await seedSampleTasks(agent);

      const asc1 = await agent.get('/api/tasks?sort=asc');
      const asc2 = await agent.get('/api/tasks?sort=asc');
      expect(asc1.body.data.tasks[0].dueDate).toBe('2026-12-25T00:00:00.000Z');
      expect(asc1.body.data.tasks.map((t) => t._id)).toEqual(asc2.body.data.tasks.map((t) => t._id));

      const desc = await agent.get('/api/tasks?sort=desc');
      expect(desc.body.data.tasks[0].dueDate).toBe('2026-12-31T00:00:00.000Z');
    });

    it('should paginate accurately and validate page and limit bounds', async () => {
      const { agent } = await registerAndGetAgent('Clara', 'clara@example.com');
      await seedSampleTasks(agent);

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
  });

  describe('Task aggregation', () => {
    it('keeps counts and filtered results in sync when completing and reopening a task', async () => {
      const { agent } = await registerAndGetAgent('Dan', 'dan@example.com');
      const created = await agent.post('/api/tasks')
        .send({ title: 'Review release notes', dueDate: '2026-12-28' }).expect(201);
      const id = created.body.data.task._id;

      for (const status of ['completed', 'todo']) {
        await agent.patch('/api/tasks/' + id).send({ status }).expect(200);
        const completed = status === 'completed' ? 1 : 0;
        const summary = await agent.get('/api/tasks/summary').expect(200);
        expect(summary.body.data).toEqual({ total: 1, todo: 1 - completed, inProgress: 0, completed });
        const open = await agent.get('/api/tasks?status=todo').expect(200);
        expect(open.body.data.pagination.totalItems).toBe(1 - completed);
      }
    });

    it('should return zero counts for an empty dashboard', async () => {
      const { agent } = await registerAndGetAgent('Dan', 'dan@example.com');

      expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
        total: 0,
        todo: 0,
        inProgress: 0,
        completed: 0,
      });
    });

    it('should update summary counts after create, status change, and delete', async () => {
      const { agent } = await registerAndGetAgent('Dan', 'dan@example.com');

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

    it('should toggle summary counts accurately across quick-complete cycles', async () => {
      const { agent } = await registerAndGetAgent('Dan', 'dan@example.com');
      const created = await agent.post('/api/tasks').send({
        title: 'Quick toggle task',
        status: 'todo',
        dueDate: '2026-12-28',
      });
      const taskId = created.body.data.task._id;

      await agent.patch(`/api/tasks/${taskId}`).send({ status: 'completed' });
      expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
        total: 1,
        todo: 0,
        inProgress: 0,
        completed: 1,
      });

      await agent.patch(`/api/tasks/${taskId}`).send({ status: 'todo' });
      expect((await agent.get('/api/tasks/summary')).body.data).toEqual({
        total: 1,
        todo: 1,
        inProgress: 0,
        completed: 0,
      });
    });
  });

  describe('Task ownership', () => {
    it('should isolate tasks, search, pagination, and summary between users and prevent ownership spoofing', async () => {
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
});
