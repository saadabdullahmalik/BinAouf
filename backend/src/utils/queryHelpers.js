const { Op } = require('sequelize');

/** Parse Mongoose-style sort string (e.g. "-createdAt") for Sequelize */
const parseSort = (sortStr, defaultOrder = [['createdAt', 'DESC']]) => {
  if (!sortStr) return defaultOrder;
  const desc = sortStr.startsWith('-');
  const field = desc ? sortStr.slice(1) : sortStr;
  return [[field, desc ? 'DESC' : 'ASC']];
};

const ilike = (value) => ({ [Op.iLike]: `%${value}%` });

const orIlike = (fields, search) => ({
  [Op.or]: fields.map((f) => ({ [f]: ilike(search) })),
});

/** Map Sequelize group rows to legacy { _id, count } shape */
const toAggregateShape = (rows, idKey = 'status') =>
  rows.map((r) => ({
    _id: r[idKey] ?? r._id,
    count: Number(r.count),
  }));

module.exports = { Op, parseSort, ilike, orIlike, toAggregateShape };
