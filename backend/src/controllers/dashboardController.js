const { Inquiry, Order, Product, User } = require('../models');
const sequelize = require('../config/sequelize');
const catchAsync = require('../utils/catchAsync');
const ApiResponse = require('../utils/ApiResponse');
const { Op, toAggregateShape } = require('../utils/queryHelpers');

exports.getStats = catchAsync(async (_req, res) => {
  const activeStatuses = ['pending', 'confirmed', 'processing', 'shipped'];

  const [
    totalInquiries,
    newInquiries,
    unreadInquiries,
    totalOrders,
    activeOrders,
    totalProducts,
    activeProducts,
    totalUsers,
    recentInquiries,
    recentOrders,
    inquiriesByStatus,
    ordersByStatus,
    ordersByMonth,
  ] = await Promise.all([
    Inquiry.count(),
    Inquiry.count({ where: { status: 'new' } }),
    Inquiry.count({ where: { isRead: false } }),
    Order.count(),
    Order.count({ where: { status: { [Op.in]: activeStatuses } } }),
    Product.count(),
    Product.count({ where: { isActive: true } }),
    User.count(),
    Inquiry.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5,
      attributes: ['id', 'name', 'email', 'product', 'status', 'createdAt'],
      raw: true,
    }),
    Order.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5,
      attributes: ['id', 'orderNumber', 'clientName', 'status', 'totalValue', 'currency', 'createdAt'],
      raw: true,
    }),
    Inquiry.findAll({
      attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['status'],
      raw: true,
    }),
    Order.findAll({
      attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['status'],
      raw: true,
    }),
    sequelize.query(
      `SELECT
        EXTRACT(YEAR FROM "createdAt")::int AS year,
        EXTRACT(MONTH FROM "createdAt")::int AS month,
        COUNT(*)::int AS count,
        COALESCE(SUM("totalValue"), 0)::float AS revenue
      FROM orders
      GROUP BY year, month
      ORDER BY year DESC, month DESC
      LIMIT 12`,
      { type: sequelize.QueryTypes.SELECT }
    ),
  ]);

  const monthChart = ordersByMonth.map((row) => ({
    _id: { year: row.year, month: row.month },
    count: Number(row.count),
    revenue: Number(row.revenue),
  }));

  res.json(new ApiResponse(200, 'Dashboard stats retrieved', {
    counts: {
      totalInquiries,
      newInquiries,
      unreadInquiries,
      totalOrders,
      activeOrders,
      totalProducts,
      activeProducts,
      totalUsers,
    },
    recentInquiries,
    recentOrders,
    charts: {
      inquiriesByStatus: toAggregateShape(inquiriesByStatus, 'status'),
      ordersByStatus: toAggregateShape(ordersByStatus, 'status'),
      ordersByMonth: monthChart,
    },
  }));
});
