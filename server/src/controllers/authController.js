import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { clearAuthCookie, setAuthCookie } from '../utils/tokenUtils.js';

const formatUserResponse = (user) => ({
  id: user._id ? user._id.toString() : user.id,
  name: user.name,
  email: user.email,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const user = await User.create({ name, email, password });
  setAuthCookie(res, user._id.toString());

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: {
      user: formatUserResponse(user),
    },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  setAuthCookie(res, user._id.toString());

  res.status(200).json({
    success: true,
    message: 'Signed in successfully',
    data: {
      user: formatUserResponse(user),
    },
  });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);

  res.status(200).json({
    success: true,
    message: 'Signed out successfully',
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: req.user,
    },
  });
});
