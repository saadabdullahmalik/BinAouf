const requestLogger = (req, _res, next) => {
  const ts = new Date().toISOString();
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  if (process.env.NODE_ENV !== 'test') {
    console.log(`[${ts}] ${req.method.padEnd(6)} ${req.originalUrl}  — ${ip}`);
  }
  next();
};

module.exports = requestLogger;
