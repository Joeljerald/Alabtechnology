import mongoose from 'mongoose';
import { Task } from '../models/Task.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ensureValidObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid task ID');
  }
};

export const getTasks = asyncHandler(async (req, res) => {
  const { search, status, priority, sort, page, limit } = req.validatedQuery;

  const filter = {
    user: req.user.id,
  };

  if (search) {
    filter.title = { $regex: escapeRegex(search), $options: 'i' };
  }

  if (status) {
    filter.status = status;
  }

  if (priority) {
    filter.priority = priority;
  }

  const sortDirection = sort === 'desc' ? -1 : 1;
  const skip = (page - 1) * limit;

  const [tasks, totalItems] = await Promise.all([
    Task.find(filter)
      .select('-__v')
      .sort({ dueDate: sortDirection, _id: sortDirection })
      .skip(skip)
      .limit(limit)
      .lean(),
    Task.countDocuments(filter),
  ]);

  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit);

  res.status(200).json({
    success: true,
    data: {
      tasks,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
      },
    },
  });
});

export const getTaskSummary = asyncHandler(async (req, res) => {
  const userObjectId = new mongoose.Types.ObjectId(req.user.id);

  const groupedCounts = await Task.aggregate([
    { $match: { user: userObjectId } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const countsByStatus = {
    todo: 0,
    in_progress: 0,
    completed: 0,
  };

  for (const entry of groupedCounts) {
    if (Object.hasOwn(countsByStatus, entry._id)) {
      countsByStatus[entry._id] = entry.count;
    }
  }

  const total =
    countsByStatus.todo + countsByStatus.in_progress + countsByStatus.completed;

  res.status(200).json({
    success: true,
    data: {
      total,
      todo: countsByStatus.todo,
      inProgress: countsByStatus.in_progress,
      completed: countsByStatus.completed,
    },
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  ensureValidObjectId(req.params.id);

  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user.id,
  })
    .select('-__v')
    .lean();

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  res.status(200).json({
    success: true,
    data: {
      task,
    },
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  const task = await Task.create({
    user: req.user.id,
    title,
    description,
    status,
    priority,
    dueDate,
  });

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: {
      task,
    },
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  ensureValidObjectId(req.params.id);

  const allowedUpdates = {};
  const updatableFields = ['title', 'description', 'status', 'priority', 'dueDate'];

  for (const field of updatableFields) {
    if (req.body[field] !== undefined) {
      allowedUpdates[field] = req.body[field];
    }
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { $set: allowedUpdates },
    { new: true, runValidators: true }
  );

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: {
      task,
    },
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  ensureValidObjectId(req.params.id);

  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
  });
});
