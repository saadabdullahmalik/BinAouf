const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const FAQ = sequelize.define(
  'FAQ',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    question: { type: DataTypes.STRING(300), allowNull: false },
    answer: { type: DataTypes.STRING(1500), allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    order: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { tableName: 'faqs' }
);

FAQ.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  return values;
};

module.exports = FAQ;
