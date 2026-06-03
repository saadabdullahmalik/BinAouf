const User = require('./User');
const Product = require('./Product');
const FAQ = require('./FAQ');
const Testimonial = require('./Testimonial');
const Inquiry = require('./Inquiry');
const Order = require('./Order');
const Contact = require('./Contact');

/* ── Associations ─────────────────────────────────────────────────────────── */
Inquiry.belongsTo(User, { as: 'assignedTo', foreignKey: 'assignedToId' });
Inquiry.belongsTo(Order, { as: 'convertedToOrder', foreignKey: 'convertedToOrderId' });

Order.belongsTo(User, { as: 'assignedTo', foreignKey: 'assignedToId' });
Order.belongsTo(Inquiry, { as: 'inquiryRef', foreignKey: 'inquiryRefId' });

/** Enrich notes JSON with user name/email for addedBy ids */
const enrichNotes = async (notes = []) => {
  if (!notes.length) return notes;
  const ids = [...new Set(notes.map((n) => n.addedBy).filter(Boolean))];
  if (!ids.length) return notes;

  const users = await User.findAll({
    where: { id: ids },
    attributes: ['id', 'name', 'email'],
  });
  const byId = Object.fromEntries(users.map((u) => [u.id, u]));

  return notes.map((n) => ({
    ...n,
    addedBy: byId[n.addedBy] || n.addedBy,
  }));
};

module.exports = {
  User,
  Product,
  FAQ,
  Testimonial,
  Inquiry,
  Order,
  Contact,
  enrichNotes,
};
