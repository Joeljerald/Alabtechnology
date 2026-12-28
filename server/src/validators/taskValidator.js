import { z } from 'zod';
import { parseCalendarDate } from '../utils/dateUtils.js';
import {
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from '../utils/taskConstants.js';

const dueDateField = z
  .string({ required_error: 'Due date is required' })
  .trim()
  .min(1, 'Due date is required')
  .transform((value, ctx) => {
    const parsed = parseCalendarDate(value);
    if (!parsed) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Due date must be a valid YYYY-MM-DD calendar date',
      });
      return z.NEVER;
    }
    return parsed;
  });

export const createTaskSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .trim()
    .min(1, 'Title is required')
    .max(120, 'Title cannot exceed 120 characters'),
  description: z
    .string()
    .trim()
    .max(1000, 'Description cannot exceed 1000 characters')
    .optional()
    .default(''),
  status: z.enum(TASK_STATUSES).optional().default('todo'),
  priority: z.enum(TASK_PRIORITIES).optional().default('medium'),
  dueDate: dueDateField,
});

export const updateTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, 'Title cannot be empty')
      .max(120, 'Title cannot exceed 120 characters')
      .optional(),
    description: z
      .string()
      .trim()
      .max(1000, 'Description cannot exceed 1000 characters')
      .optional(),
    status: z.enum(TASK_STATUSES).optional(),
    priority: z.enum(TASK_PRIORITIES).optional(),
    dueDate: dueDateField.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const taskQuerySchema = z.object({
  search: z
    .string()
    .trim()
    .max(100, 'Search query cannot exceed 100 characters')
    .optional()
    .default(''),
  status: z
    .enum(['', ...TASK_STATUSES], {
      errorMap: () => ({ message: 'Invalid status filter' }),
    })
    .optional()
    .default(''),
  priority: z
    .enum(['', ...TASK_PRIORITIES], {
      errorMap: () => ({ message: 'Invalid priority filter' }),
    })
    .optional()
    .default(''),
  sort: z
    .enum(['asc', 'desc'], {
      errorMap: () => ({ message: 'Sort must be asc or desc' }),
    })
    .optional()
    .default('asc'),
  page: z.coerce
    .number()
    .int('Page must be an integer')
    .min(1, 'Page must be at least 1')
    .optional()
    .default(1),
  limit: z.coerce
    .number()
    .int('Limit must be an integer')
    .min(1, 'Limit must be at least 1')
    .max(MAX_PAGE_SIZE, `Limit cannot exceed ${MAX_PAGE_SIZE}`)
    .optional()
    .default(DEFAULT_PAGE_SIZE),
});
