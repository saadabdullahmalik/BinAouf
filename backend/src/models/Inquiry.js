const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const PRODUCT_ENUM = [
  'Edible Himalayan Salt',
  'Animal Lick Salt Blocks',
  'Bath & Spa Salt',
  'Salt Lamps & Décor',
  'Custom / Private Label',
  'Multiple Products / Container',
];

const ORDER_TYPE_ENUM = [
  'Sample Order',
  'Wholesale',
  'Bulk / Container',
  'Private Label',
  'Retail / Small',
  'Just Enquiring',
];

const Inquiry = sequelize.define(
  'Inquiry',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    company: { type: DataTypes.STRING(120), defaultValue: '' },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      set(value) {
        this.setDataValue('email', value?.toLowerCase().trim());
      },
    },
    phone: { type: DataTypes.STRING, defaultValue: '' },
    country: { type: DataTypes.STRING, allowNull: false },
    product: {
      type: DataTypes.ENUM(...PRODUCT_ENUM),
      allowNull: false,
    },
    orderType: {
      type: DataTypes.ENUM(...ORDER_TYPE_ENUM),
      allowNull: false,
    },
    quantity: { type: DataTypes.STRING, defaultValue: '' },
    market: { type: DataTypes.STRING, defaultValue: '' },
    message: { type: DataTypes.STRING(2000), allowNull: false },
    status: {
      type: DataTypes.ENUM('new', 'reviewing', 'replied', 'in_progress', 'converted', 'closed'),
      defaultValue: 'new',
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      defaultValue: 'medium',
    },
    assignedToId: { type: DataTypes.INTEGER, allowNull: true },
    notes: { type: DataTypes.JSONB, defaultValue: [] },
    convertedToOrderId: { type: DataTypes.INTEGER, allowNull: true },
    ipAddress: { type: DataTypes.STRING, defaultValue: '' },
    source: { type: DataTypes.STRING, defaultValue: 'website' },
    isRead: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  { tableName: 'inquiries' }
);

Inquiry.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  if (this.assignedTo) values.assignedTo = this.assignedTo;
  if (this.convertedToOrder) values.convertedToOrder = this.convertedToOrder;
  return values;
};

module.exports = Inquiry;
