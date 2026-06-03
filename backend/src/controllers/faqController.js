const { FAQ } = require('../models');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getFAQs = catchAsync(async (req, res) => {
  const where = req.user ? {} : { isActive: true };
  const faqs = await FAQ.findAll({ where, order: [['order', 'ASC']] });
  res.json(new ApiResponse(200, 'FAQs retrieved', faqs));
});

exports.getFAQ = catchAsync(async (req, res) => {
  const faq = await FAQ.findByPk(req.params.id);
  if (!faq) throw new ApiError(404, 'FAQ not found');
  res.json(new ApiResponse(200, 'FAQ retrieved', faq));
});

exports.createFAQ = catchAsync(async (req, res) => {
  const { question, answer, isActive, order } = req.body;
  const faq = await FAQ.create({ question, answer, isActive, order });
  res.status(201).json(new ApiResponse(201, 'FAQ created', faq));
});

exports.updateFAQ = catchAsync(async (req, res) => {
  const faq = await FAQ.findByPk(req.params.id);
  if (!faq) throw new ApiError(404, 'FAQ not found');
  await faq.update(req.body);
  res.json(new ApiResponse(200, 'FAQ updated', faq));
});

exports.deleteFAQ = catchAsync(async (req, res) => {
  const faq = await FAQ.findByPk(req.params.id);
  if (!faq) throw new ApiError(404, 'FAQ not found');
  await faq.destroy();
  res.json(new ApiResponse(200, 'FAQ deleted'));
});

exports.reorderFAQs = catchAsync(async (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items)) throw new ApiError(400, 'items must be an array');
  await Promise.all(
    items.map(({ id, order }) => FAQ.update({ order }, { where: { id } }))
  );
  res.json(new ApiResponse(200, 'FAQs reordered'));
});
