const express    = require('express');
const helmet     = require('helmet');
const cors       = require('cors');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');
const compression = require('compression');
const path        = require('path');

const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/logger');

const authRoutes        = require('./routes/authRoutes');
const userRoutes        = require('./routes/userRoutes');
const inquiryRoutes     = require('./routes/inquiryRoutes');
const productRoutes     = require('./routes/productRoutes');
const faqRoutes         = require('./routes/faqRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const orderRoutes       = require('./routes/orderRoutes');
const dashboardRoutes   = require('./routes/dashboardRoutes');
const contactRoutes     = require('./routes/contactRoutes');

const app = express();

/* ── Security ─────────────────────────────────────────────────────────────── */
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));

/* Global rate limiter */
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
}));

/* Strict rate limiter for auth endpoints */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many auth attempts. Please wait 15 minutes.' },
});

/* ── Body Parsing ─────────────────────────────────────────────────────────── */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(compression());

/* ── Logging ──────────────────────────────────────────────────────────────── */
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
app.use(requestLogger);

/* ── Static file serving (uploads) ──────────────────────────────────────────*/
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/* ── Health check ─────────────────────────────────────────────────────────── */
app.get('/health', (_req, res) =>
  res.json({ success: true, message: 'Bin Aouf API is running', env: process.env.NODE_ENV })
);

/* ── Routes ───────────────────────────────────────────────────────────────── */
app.use('/api/auth',         authLimiter, authRoutes);
app.use('/api/users',        userRoutes);
app.use('/api/contact',      contactRoutes);
app.use('/api/inquiries',    inquiryRoutes);
app.use('/api/products',     productRoutes);
app.use('/api/faqs',         faqRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/orders',       orderRoutes);
app.use('/api/dashboard',    dashboardRoutes);

/* ── 404 handler ──────────────────────────────────────────────────────────── */
app.use((_req, res) =>
  res.status(404).json({ success: false, message: 'Route not found' })
);

/* ── Global error handler ─────────────────────────────────────────────────── */
app.use(errorHandler);

module.exports = app;
