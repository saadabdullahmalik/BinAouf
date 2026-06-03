const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Product = sequelize.define(
  'Product',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM('edible', 'animal', 'bath', 'decor', 'tiles', 'bricks', 'custom'),
      allowNull: false,
    },
    categoryLabel: { type: DataTypes.STRING, allowNull: true },
    description: { type: DataTypes.STRING(1200), allowNull: true },
    icon: { type: DataTypes.STRING, defaultValue: '' },
    gradient: { type: DataTypes.STRING, defaultValue: '' },
    ctaText: { type: DataTypes.STRING, defaultValue: 'Get Quote →' },
    tags: { type: DataTypes.JSONB, defaultValue: [] },
    specs: { type: DataTypes.JSONB, defaultValue: [] },
    packInfo: { type: DataTypes.JSONB, defaultValue: [] },
    images: { type: DataTypes.JSONB, defaultValue: [] },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    isFeatured: { type: DataTypes.BOOLEAN, defaultValue: false },
    order: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { tableName: 'products' }
);

Product.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  return values;
};

module.exports = Product;
