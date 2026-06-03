const { Order, enrichNotes } = require('../models');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const paginate = require('../utils/paginate');
const { Op, parseSort, orIlike } = require('../utils/queryHelpers');

const orderIncludes = [
  { association: 'assignedTo', attributes: ['id', 'name', 'email'] },
  { association: 'inquiryRef', attributes: ['id', 'name', 'email', 'status'] },
];

exports.createOrder = catchAsync(async (req, res) => {
  const body = { ...req.body };
  if (body.inquiryRef) {
    body.inquiryRefId = body.inquiryRef;
    delete body.inquiryRef;
  }
  if (body.assignedTo) {
    body.assignedToId = body.assignedTo;
    delete body.assignedTo;
  }
  const order = await Order.create(body);
  res.status(201).json(new ApiResponse(201, 'Order created', order));
});

exports.getOrders = catchAsync(async (req, res) => {
  const { status, paymentStatus, clientEmail, search } = req.query;
  const where = {};

  if (status) where.status = status;
  if (paymentStatus) where.paymentStatus = paymentStatus;
  if (clientEmail) where.clientEmail = { [Op.iLike]: `%${clientEmail}%` };
  if (search) Object.assign(where, orIlike(['clientName', 'clientCompany', 'orderNumber'], search));

  const total = await Order.count({ where });
  const { skip, limit, meta } = paginate(req.query, total);

  const orders = await Order.findAll({
    where,
    order: parseSort(req.query.sort),
    offset: skip,
    limit,
    include: orderIncludes,
  });

  res.json(new ApiResponse(200, 'Orders retrieved', orders, meta));
});

exports.getOrder = catchAsync(async (req, res) => {
  const order = await Order.findByPk(req.params.id, {
    include: [
      { association: 'assignedTo', attributes: ['id', 'name', 'email'] },
      { association: 'inquiryRef' },
    ],
  });
  if (!order) throw new ApiError(404, 'Order not found');

  const data = order.toJSON();
  data.notes = await enrichNotes(data.notes);
  res.json(new ApiResponse(200, 'Order retrieved', data));
});

exports.updateOrder = catchAsync(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) throw new ApiError(404, 'Order not found');

  const allowed = [
    'status', 'paymentStatus', 'paymentTerms', 'shippingTerms',
    'shippingPort', 'trackingInfo', 'estimatedDelivery', 'actualDelivery',
    'totalValue', 'currency', 'items',
  ];
  allowed.forEach((k) => {
    if (req.body[k] !== undefined) order[k] = req.body[k];
  });
  if (req.body.assignedTo !== undefined) order.assignedToId = req.body.assignedTo || null;

  await order.save();
  await order.reload({ include: [{ association: 'assignedTo', attributes: ['id', 'name', 'email'] }] });
  res.json(new ApiResponse(200, 'Order updated', order));
});

exports.addNote = catchAsync(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) throw new ApiError(404, 'Order not found');

  const notes = [...(order.notes || [])];
  notes.push({
    text: req.body.text,
    addedBy: req.user.id,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  order.notes = notes;
  order.changed('notes', true);
  await order.save();

  const enriched = await enrichNotes(order.notes);
  res.json(new ApiResponse(200, 'Note added', enriched));
});

exports.deleteOrder = catchAsync(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) throw new ApiError(404, 'Order not found');
  await order.destroy();
  res.json(new ApiResponse(200, 'Order deleted'));
});
