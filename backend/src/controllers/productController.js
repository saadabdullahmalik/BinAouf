const { Product } = require('../models');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const paginate = require('../utils/paginate');
const { parseSort, orIlike } = require('../utils/queryHelpers');

exports.getProducts = catchAsync(async (req, res) => {
  const { category, search, isActive, isFeatured } = req.query;
  const where = {};

  if (category) where.category = category;
  if (search) Object.assign(where, orIlike(['name', 'description'], search));
  if (isActive !== undefined) where.isActive = isActive === 'true';
  if (isFeatured !== undefined) where.isFeatured = isFeatured === 'true';
  if (!req.user) where.isActive = true;

  const total = await Product.count({ where });
  const { skip, limit, meta } = paginate(req.query, total);

  const products = await Product.findAll({
    where,
    order: parseSort(req.query.sort, [['order', 'ASC']]),
    offset: skip,
    limit,
  });

  res.json(new ApiResponse(200, 'Products retrieved', products, meta));
});

exports.getByCategory = catchAsync(async (req, res) => {
  const products = await Product.findAll({
    where: { category: req.params.category, isActive: true },
    order: [['order', 'ASC']],
  });
  res.json(new ApiResponse(200, 'Products retrieved', products));
});

exports.getProduct = catchAsync(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  res.json(new ApiResponse(200, 'Product retrieved', product));
});

exports.createProduct = catchAsync(async (req, res) => {
  const data = { ...req.body };
  if (req.files?.length) {
    data.images = req.files.map((f) => `/uploads/${f.filename}`);
  }
  const product = await Product.create(data);
  res.status(201).json(new ApiResponse(201, 'Product created', product));
});

exports.updateProduct = catchAsync(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');

  Object.assign(product, req.body);
  if (req.files?.length) {
    const newImages = req.files.map((f) => `/uploads/${f.filename}`);
    product.images = [...(product.images || []), ...newImages];
  }
  await product.save();
  res.json(new ApiResponse(200, 'Product updated', product));
});

exports.deleteProduct = catchAsync(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  await product.destroy();
  res.json(new ApiResponse(200, 'Product deleted'));
});
