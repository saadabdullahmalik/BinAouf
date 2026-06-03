const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Contact = sequelize.define(
  'Contact',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      set(value) {
        this.setDataValue('email', value?.toLowerCase().trim());
      },
    },
    subject: { type: DataTypes.STRING(300), allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    metadata: { type: DataTypes.JSONB, defaultValue: {} },
    emailSent: { type: DataTypes.BOOLEAN, defaultValue: false },
    ipAddress: { type: DataTypes.STRING, defaultValue: '' },
  },
  { tableName: 'contacts' }
);

Contact.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  return values;
};

module.exports = Contact;
