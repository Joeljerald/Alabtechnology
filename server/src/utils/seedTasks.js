import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { env } from '../config/env.js';
import { Task } from '../models/Task.js';
import { User } from '../models/User.js';
import { parseCalendarDate } from './dateUtils.js';

const SAMPLE_TASKS = [
  { title: 'Finalize Q1 product roadmap', description: 'Align engineering and design milestones for the upcoming release.', status: 'in_progress', priority: 'high', offsetDays: 2 },
  { title: 'Review API rate limiting rules', description: 'Verify login endpoint throttling thresholds before staging deploy.', status: 'todo', priority: 'high', offsetDays: -1 },
  { title: 'Design empty state illustrations', description: 'Create minimal SVG icons for empty task lists and search results.', status: 'completed', priority: 'medium', offsetDays: -4 },
  { title: 'Audit MongoDB query indexes', description: 'Confirm compound index covers user-scoped dueDate sorting.', status: 'completed', priority: 'high', offsetDays: -2 },
  { title: 'Update onboarding checklist', description: 'Refresh developer setup instructions in README.', status: 'todo', priority: 'low', offsetDays: 5 },
  { title: 'Fix mobile filter dropdown spacing', description: 'Ensure 320px viewport has no horizontal overflow.', status: 'in_progress', priority: 'medium', offsetDays: 1 },
  { title: 'Prepare sprint demo slides', description: 'Summarize completed user stories and performance metrics.', status: 'todo', priority: 'medium', offsetDays: 4 },
  { title: 'Verify HttpOnly cookie settings', description: 'Check SameSite and Secure flags across environments.', status: 'completed', priority: 'high', offsetDays: -3 },
  { title: 'Refactor task form validation', description: 'Share calendar date validation helpers between client and server.', status: 'todo', priority: 'low', offsetDays: 7 },
  { title: 'Write integration tests for pagination', description: 'Cover page boundaries and last-item deletion edge cases.', status: 'in_progress', priority: 'high', offsetDays: 0 },
  { title: 'Clean up unused CSS tokens', description: 'Remove deprecated utility overrides from index.css.', status: 'completed', priority: 'low', offsetDays: -6 },
  { title: 'Configure automated lint check', description: 'Run ESLint on client components prior to commit.', status: 'todo', priority: 'medium', offsetDays: 6 },
  { title: 'Test aggregation summary endpoint', description: 'Confirm zero counts are returned for unused statuses.', status: 'completed', priority: 'medium', offsetDays: -1 },
  { title: 'Document API error responses', description: 'List 400, 401, 404, 409, and 429 status payloads.', status: 'todo', priority: 'low', offsetDays: 9 },
  { title: 'Review accessibility contrast ratios', description: 'Ensure badges and muted labels meet WCAG AA contrast.', status: 'in_progress', priority: 'medium', offsetDays: 3 },
];

const getOffsetDateString = (offsetDays) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + offsetDays);
  return date.toISOString().slice(0, 10);
};

const runSeed = async () => {
  const emailArg = process.argv.find((arg) => arg.startsWith('--email='));
  const targetEmail = (emailArg ? emailArg.split('=')[1] : process.env.SEED_EMAIL || '').trim().toLowerCase();

  if (!targetEmail) {
    console.error('Usage: npm --prefix server run seed -- --email=user@example.com');
    process.exit(1);
  }

  await connectDatabase(env.mongoUri);
  const user = await User.findOne({ email: targetEmail });

  if (!user) {
    console.error(`No user found with email "${targetEmail}". Register the account first.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  const docs = SAMPLE_TASKS.map((item) => ({
    user: user._id,
    title: item.title,
    description: item.description,
    status: item.status,
    priority: item.priority,
    dueDate: parseCalendarDate(getOffsetDateString(item.offsetDays)),
  }));

  await Task.insertMany(docs);
  console.log(`Inserted ${docs.length} sample tasks for ${user.email}.`);
  await mongoose.disconnect();
};

runSeed().catch(async (error) => {
  console.error('Seed failed:', error.message);
  await mongoose.disconnect();
  process.exit(1);
});
