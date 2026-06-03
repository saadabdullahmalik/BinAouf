const { User } = require('../models');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const paginate = require('../utils/paginate');
const { parseSort, orIlike } = require('../utils/queryHelpers');

exports.getUsers = catchAsync(async (req, res) => {
  const { search, role, isActive } = req.query;
  const where = {};

  if (search) Object.assign(where, orIlike(['name', 'email'], search));
  if (role) where.role = role;
  if (isActive !== undefined) where.isActive = isActive === 'true';

  const total = await User.count({ where });
  const { skip, limit, meta } = paginate(req.query, total);

  const users = await User.findAll({
    where,
    order: parseSort(req.query.sort),
    offset: skip,
    limit,
  });

  res.json(new ApiResponse(200, 'Users retrieved', users, meta));
});

exports.getUser = catchAsync(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  res.json(new ApiResponse(200, 'User retrieved', user));
});

exports.createUser = catchAsync(async (req, res) => {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ where: { email } });
  if (exists) throw new ApiError(409, 'User with this email already exists');
  const user = await User.scope('withPassword').create({ name, email, password, role });
  res.status(201).json(new ApiResponse(201, 'User created', user));
});

exports.updateUser = catchAsync(async (req, res) => {
  const allowed = ['name', 'email', 'role', 'isActive', 'avatar'];
  const user = await User.findByPk(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');

  allowed.forEach((k) => {
    if (req.body[k] !== undefined) user[k] = req.body[k];
  });
  if (req.file) user.avatar = `/uploads/${req.file.filename}`;

  await user.save();
  res.json(new ApiResponse(200, 'User updated', user));
});

exports.deleteUser = catchAsync(async (req, res) => {
  if (String(req.params.id) === String(req.user.id)) {
    throw new ApiError(400, 'You cannot delete your own account');
  }
  const user = await User.findByPk(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  await user.destroy();
  res.json(new ApiResponse(200, 'User deleted'));
});
