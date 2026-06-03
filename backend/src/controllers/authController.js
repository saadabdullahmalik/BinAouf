const jwt = require('jsonwebtoken');
const { User } = require('../models');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '30d',
  });

exports.login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.scope('withPassword').findOne({ where: { email } });
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }
  if (!user.isActive) {
    throw new ApiError(403, 'Your account has been deactivated. Contact an administrator.');
  }

  user.lastLogin = new Date();
  await user.save({ fields: ['lastLogin'] });

  const token = signToken(user.id);
  res.json(new ApiResponse(200, 'Login successful', { token, user }));
});

exports.register = catchAsync(async (req, res) => {
  const { name, email, password, role } = req.body;

  const exists = await User.findOne({ where: { email } });
  if (exists) throw new ApiError(409, 'A user with this email already exists');

  const user = await User.scope('withPassword').create({ name, email, password, role });
  const token = signToken(user.id);

  res.status(201).json(new ApiResponse(201, 'User created successfully', { token, user }));
});

exports.getMe = catchAsync(async (req, res) => {
  res.json(new ApiResponse(200, 'Current user retrieved', req.user));
});

exports.changePassword = catchAsync(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.scope('withPassword').findByPk(req.user.id);
  if (!(await user.comparePassword(currentPassword))) {
    throw new ApiError(400, 'Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.json(new ApiResponse(200, 'Password changed successfully'));
});

exports.logout = (_req, res) => {
  res.json(new ApiResponse(200, 'Logged out successfully'));
};
