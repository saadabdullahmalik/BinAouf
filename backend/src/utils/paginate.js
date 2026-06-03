/**
 * Build a pagination object from query string and total count.
 * Usage: const { skip, limit, meta } = paginate(req.query, totalCount)
 */
const paginate = (query, total) => {
  const page  = Math.max(1, parseInt(query.page)  || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
  const skip  = (page - 1) * limit;

  return {
    skip,
    limit,
    meta: {
      total,
      page,
      limit,
      pages:    Math.ceil(total / limit),
      hasNext:  page * limit < total,
      hasPrev:  page > 1,
    },
  };
};

module.exports = paginate;
