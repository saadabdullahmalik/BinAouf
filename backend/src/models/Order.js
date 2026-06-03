const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Order = sequelize.define(
  'Order',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    inquiryRefId: { type: DataTypes.INTEGER, allowNull: true },
    orderNumber: { type: DataTypes.STRING, unique: true, allowNull: true },
    clientName: { type: DataTypes.STRING, allowNull: false },
    clientCompany: { type: DataTypes.STRING, defaultValue: '' },
    clientEmail: {
      type: DataTypes.STRING,
      allowNull: false,
      set(value) {
        this.setDataValue('clientEmail', value?.toLowerCase().trim());
      },
    },
    clientPhone: { type: DataTypes.STRING, defaultValue: '' },
    clientCountry: { type: DataTypes.STRING, allowNull: true },
    items: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
    totalValue: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
    currency: { type: DataTypes.STRING(3), defaultValue: 'USD' },
    paymentStatus: {
      type: DataTypes.ENUM('unpaid', 'partial', 'paid'),
      defaultValue: 'unpaid',
    },
    paymentTerms: { type: DataTypes.STRING, defaultValue: '' },
    shippingPort: { type: DataTypes.STRING, defaultValue: 'Port Qasim, Karachi' },
    shippingTerms: {
      type: DataTypes.ENUM('FOB', 'CIF', 'DDP', 'EXW', 'DAP', ''),
      defaultValue: 'FOB',
    },
    estimatedDelivery: { type: DataTypes.DATE, allowNull: true },
    actualDelivery: { type: DataTypes.DATE, allowNull: true },
    trackingInfo: { type: DataTypes.STRING, defaultValue: '' },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'),
      defaultValue: 'pending',
    },
    assignedToId: { type: DataTypes.INTEGER, allowNull: true },
    notes: { type: DataTypes.JSONB, defaultValue: [] },
  },
  { tableName: 'orders' }
);

Order.beforeCreate(async (order) => {
  if (!order.orderNumber) {
    const count = await Order.count();
    const year = new Date().getFullYear().toString().slice(2);
    order.orderNumber = `BA-${year}-${String(count + 1).padStart(4, '0')}`;
  }
});

Order.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  if (this.assignedTo) values.assignedTo = this.assignedTo;
  if (this.inquiryRef) values.inquiryRef = this.inquiryRef;
  return values;
};

module.exports = Order;
