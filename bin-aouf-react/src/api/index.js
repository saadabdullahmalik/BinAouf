import api from './axios';

/* ─────────────────────────────────────────────────────────────────────────── *
 *  AUTH
 * ─────────────────────────────────────────────────────────────────────────── */
export const authAPI = {
  login:          (data)    => api.post('/auth/login', data),
  logout:         ()        => api.post('/auth/logout'),
  getMe:          ()        => api.get('/auth/me'),
  changePassword: (data)    => api.put('/auth/change-password', data),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  CONTACT  (public form — email + database backup)
 * ─────────────────────────────────────────────────────────────────────────── */
export const contactAPI = {
  /** Submit contact / quote form — no auth required */
  submit: (data) => api.post('/contact', data),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  INQUIRIES  (admin CRM — created automatically from contact when applicable)
 * ─────────────────────────────────────────────────────────────────────────── */
export const inquiryAPI = {
  /** Submit the public contact form — no auth required */
  submit: (data) => api.post('/inquiries', data),

  /** Admin: list with filters and pagination */
  getAll: (params = {}) => api.get('/inquiries', { params }),

  /** Admin: single inquiry */
  getById: (id) => api.get(`/inquiries/${id}`),

  /** Admin: update status / priority / assignee */
  update: (id, data) => api.put(`/inquiries/${id}`, data),

  /** Admin: add a CRM note */
  addNote: (id, text) => api.post(`/inquiries/${id}/notes`, { text }),

  /** Admin: convert inquiry to order */
  convertToOrder: (id, extraData = {}) => api.post(`/inquiries/${id}/convert`, extraData),

  /** Admin: delete */
  delete: (id) => api.delete(`/inquiries/${id}`),

  /** Admin: quick stats (by status, unread count) */
  getStats: () => api.get('/inquiries/stats'),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  PRODUCTS
 * ─────────────────────────────────────────────────────────────────────────── */
export const productAPI = {
  /** Public: list all active products (supports ?category=edible etc.) */
  getAll: (params = {}) => api.get('/products', { params }),

  /** Public: products by category */
  getByCategory: (category) => api.get(`/products/category/${category}`),

  /** Public: single product */
  getById: (id) => api.get(`/products/${id}`),

  /** Admin: create — pass FormData if uploading images */
  create: (data) => api.post('/products', data, {
    headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
  }),

  /** Admin: update */
  update: (id, data) => api.put(`/products/${id}`, data, {
    headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
  }),

  /** Admin: delete */
  delete: (id) => api.delete(`/products/${id}`),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  FAQS
 * ─────────────────────────────────────────────────────────────────────────── */
export const faqAPI = {
  getAll:   ()           => api.get('/faqs'),
  getById:  (id)         => api.get(`/faqs/${id}`),
  create:   (data)       => api.post('/faqs', data),
  update:   (id, data)   => api.put(`/faqs/${id}`, data),
  delete:   (id)         => api.delete(`/faqs/${id}`),
  reorder:  (items)      => api.put('/faqs/reorder', { items }),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  TESTIMONIALS
 * ─────────────────────────────────────────────────────────────────────────── */
export const testimonialAPI = {
  getAll:   ()           => api.get('/testimonials'),
  getById:  (id)         => api.get(`/testimonials/${id}`),
  create:   (data)       => api.post('/testimonials', data),
  update:   (id, data)   => api.put(`/testimonials/${id}`, data),
  delete:   (id)         => api.delete(`/testimonials/${id}`),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  ORDERS
 * ─────────────────────────────────────────────────────────────────────────── */
export const orderAPI = {
  getAll:   (params = {}) => api.get('/orders', { params }),
  getById:  (id)          => api.get(`/orders/${id}`),
  create:   (data)        => api.post('/orders', data),
  update:   (id, data)    => api.put(`/orders/${id}`, data),
  addNote:  (id, text)    => api.post(`/orders/${id}/notes`, { text }),
  delete:   (id)          => api.delete(`/orders/${id}`),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  USERS (admin panel)
 * ─────────────────────────────────────────────────────────────────────────── */
export const userAPI = {
  getAll:   (params = {}) => api.get('/users', { params }),
  getById:  (id)          => api.get(`/users/${id}`),
  create:   (data)        => api.post('/users', data),
  update:   (id, data)    => api.put(`/users/${id}`, data, {
    headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
  }),
  delete:   (id)          => api.delete(`/users/${id}`),
};

/* ─────────────────────────────────────────────────────────────────────────── *
 *  DASHBOARD
 * ─────────────────────────────────────────────────────────────────────────── */
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};
