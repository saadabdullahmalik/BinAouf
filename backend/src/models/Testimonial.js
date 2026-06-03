const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Testimonial = sequelize.define(
  'Testimonial',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    company: { type: DataTypes.STRING(120), defaultValue: '' },
    location: { type: DataTypes.STRING(120), defaultValue: '' },
    quote: { type: DataTypes.STRING(600), allowNull: false },
    rating: { type: DataTypes.INTEGER, defaultValue: 5, validate: { min: 1, max: 5 } },
    initial: { type: DataTypes.STRING(3), defaultValue: '' },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    order: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { tableName: 'testimonials' }
);

Testimonial.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  return values;
};

module.exports = Testimonial;
