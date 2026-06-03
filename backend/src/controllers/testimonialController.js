const { Testimonial } = require('../models');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getTestimonials = catchAsync(async (req, res) => {
  const where = req.user ? {} : { isActive: true };
  const testimonials = await Testimonial.findAll({ where, order: [['order', 'ASC']] });
  res.json(new ApiResponse(200, 'Testimonials retrieved', testimonials));
});

exports.getTestimonial = catchAsync(async (req, res) => {
  const t = await Testimonial.findByPk(req.params.id);
  if (!t) throw new ApiError(404, 'Testimonial not found');
  res.json(new ApiResponse(200, 'Testimonial retrieved', t));
});

exports.createTestimonial = catchAsync(async (req, res) => {
  const t = await Testimonial.create(req.body);
  res.status(201).json(new ApiResponse(201, 'Testimonial created', t));
});

exports.updateTestimonial = catchAsync(async (req, res) => {
  const t = await Testimonial.findByPk(req.params.id);
  if (!t) throw new ApiError(404, 'Testimonial not found');
  await t.update(req.body);
  res.json(new ApiResponse(200, 'Testimonial updated', t));
});

exports.deleteTestimonial = catchAsync(async (req, res) => {
  const t = await Testimonial.findByPk(req.params.id);
  if (!t) throw new ApiError(404, 'Testimonial not found');
  await t.destroy();
  res.json(new ApiResponse(200, 'Testimonial deleted'));
});
