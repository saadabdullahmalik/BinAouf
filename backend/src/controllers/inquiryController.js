const { Inquiry, Order, enrichNotes } = require('../models');
const sequelize = require('../config/sequelize');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const paginate = require('../utils/paginate');
const { Op, parseSort, orIlike, toAggregateShape } = require('../utils/queryHelpers');

const inquiryIncludes = [
  { association: 'assignedTo', attributes: ['id', 'name', 'email'] },
];

exports.createInquiry = catchAsync(async (req, res) => {
  const {
    name, company, email, phone, country,
    product, orderType, quantity, market, message,
  } = req.body;

  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

  const inquiry = await Inquiry.create({
    name, company, email, phone, country,
    product, orderType, quantity, market, message,
    ipAddress: ip,
    source: 'website',
  });

  res.status(201).json(
    new ApiResponse(201, 'Your inquiry has been received. We will reply within 24 hours.', {
      id: inquiry.id,
      referenceNumber: String(inquiry.id).padStart(8, '0').slice(-8).toUpperCase(),
    })
  );
});

exports.getInquiries = catchAsync(async (req, res) => {
  const { search, status, priority, product, orderType, isRead, assignedTo } = req.query;
  const where = {};

  if (search) Object.assign(where, orIlike(['name', 'email', 'company', 'message'], search));
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (product) where.product = product;
  if (orderType) where.orderType = orderType;
  if (isRead !== undefined) where.isRead = isRead === 'true';
  if (assignedTo) where.assignedToId = assignedTo;

  const total = await Inquiry.count({ where });
  const { skip, limit, meta } = paginate(req.query, total);

  const inquiries = await Inquiry.findAll({
    where,
    order: parseSort(req.query.sort),
    offset: skip,
    limit,
    include: inquiryIncludes,
  });

  res.json(new ApiResponse(200, 'Inquiries retrieved', inquiries, meta));
});

exports.getInquiry = catchAsync(async (req, res) => {
  const inquiry = await Inquiry.findByPk(req.params.id, {
    include: [
      ...inquiryIncludes,
      { association: 'convertedToOrder' },
    ],
  });
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');

  const data = inquiry.toJSON();
  data.notes = await enrichNotes(data.notes);
  res.json(new ApiResponse(200, 'Inquiry retrieved', data));
});

exports.updateInquiry = catchAsync(async (req, res) => {
  const inquiry = await Inquiry.findByPk(req.params.id);
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');

  if (req.body.status !== undefined) inquiry.status = req.body.status;
  if (req.body.priority !== undefined) inquiry.priority = req.body.priority;
  if (req.body.assignedTo !== undefined) inquiry.assignedToId = req.body.assignedTo || null;
  if (req.body.isRead !== undefined) inquiry.isRead = req.body.isRead;

  await inquiry.save();
  await inquiry.reload({ include: inquiryIncludes });
  res.json(new ApiResponse(200, 'Inquiry updated', inquiry));
});

exports.addNote = catchAsync(async (req, res) => {
  const inquiry = await Inquiry.findByPk(req.params.id);
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');

  const notes = [...(inquiry.notes || [])];
  notes.push({
    text: req.body.text,
    addedBy: req.user.id,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  inquiry.notes = notes;
  inquiry.changed('notes', true);
  await inquiry.save();

  const enriched = await enrichNotes(inquiry.notes);
  res.json(new ApiResponse(200, 'Note added', enriched));
});

exports.deleteInquiry = catchAsync(async (req, res) => {
  const inquiry = await Inquiry.findByPk(req.params.id);
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  await inquiry.destroy();
  res.json(new ApiResponse(200, 'Inquiry deleted'));
});

exports.convertToOrder = catchAsync(async (req, res) => {
  const inquiry = await Inquiry.findByPk(req.params.id);
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  if (inquiry.convertedToOrderId) {
    throw new ApiError(400, 'This inquiry has already been converted to an order');
  }

  const order = await Order.create({
    inquiryRefId: inquiry.id,
    clientName: inquiry.name,
    clientCompany: inquiry.company,
    clientEmail: inquiry.email,
    clientPhone: inquiry.phone,
    clientCountry: inquiry.country,
    items: [{
      productName: inquiry.product,
      quantity: inquiry.quantity || 'TBD',
    }],
    ...req.body,
  });

  inquiry.convertedToOrderId = order.id;
  inquiry.status = 'converted';
  await inquiry.save();

  res.status(201).json(new ApiResponse(201, 'Inquiry converted to order', order));
});

exports.getInquiryStats = catchAsync(async (_req, res) => {
  const stats = await Inquiry.findAll({
    attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
    group: ['status'],
    raw: true,
  });
  const unread = await Inquiry.count({ where: { isRead: false } });
  res.json(new ApiResponse(200, 'Inquiry stats', {
    byStatus: toAggregateShape(stats, 'status'),
    unread,
  }));
});
