# Bin Aouf — Backend API

Production-ready REST API for the Bin Aouf Himalayan Salt export business.

**Stack:** Node.js · Express · PostgreSQL (Sequelize) · JWT · bcrypt

---

## Quick Start

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
```bash
# Copy the example file
cp .env.example .env
```
Open `.env` and set your PostgreSQL credentials:
```
DB_NAME=Bin-Aouf
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=some_long_random_secret_string_here
```

Create the database (first time only):
```bash
npm run db:create
```

### 3. Run the server
```bash
# Development (hot reload)
npm run dev

# Production
npm start
```

Server starts at `http://localhost:5000`

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | No | `development` or `production` |
| `DB_NAME` | **Yes** | PostgreSQL database name |
| `DB_USER` | **Yes** | PostgreSQL username |
| `DB_PASSWORD` | **Yes** | PostgreSQL password |
| `DB_HOST` | **Yes** | PostgreSQL host (e.g. `localhost`) |
| `DB_PORT` | No | PostgreSQL port (default: `5432`) |
| `DEBUG` | No | When `true`, logs SQL and auto-alters tables on sync |
| `JWT_SECRET` | **Yes** | Random secret for JWT signing (32+ chars) |
| `JWT_EXPIRES_IN` | No | Token expiry (default: `30d`) |
| `CLIENT_ORIGIN` | No | React app URL for CORS (default: `http://localhost:5173`) |
| `MAX_FILE_SIZE_MB` | No | Max upload file size in MB (default: `5`) |

---

## Database Design

### Entities

| Model | Purpose |
|---|---|
| `User` | Admin panel users (admin / manager / user roles) |
| `Inquiry` | Quote requests submitted via contact form |
| `Product` | Himalayan salt product catalog |
| `FAQ` | Contact page FAQ items |
| `Testimonial` | Home page client testimonials |
| `Order` | Sales orders converted from inquiries |

### Roles

| Role | Access |
|---|---|
| `admin` | Full access to all endpoints |
| `manager` | Read/write inquiries, products, FAQs, testimonials, orders. Cannot manage users. |
| `user` | Read-only access (can be expanded) |

---

## API Reference

All responses follow this shape:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Human readable message",
  "data": { },
  "meta": { "total": 40, "page": 1, "limit": 20, "pages": 2 }
}
```

---

### Authentication — `/api/auth`

#### POST `/api/auth/login`
Login with email and password.

**Body:**
```json
{ "email": "admin@binaouf.com", "password": "Password1" }
```
**Response:**
```json
{ "data": { "token": "eyJ...", "user": { "name": "Admin", "role": "admin" } } }
```

#### GET `/api/auth/me` 🔐
Returns the currently authenticated user.

#### PUT `/api/auth/change-password` 🔐
```json
{ "currentPassword": "Old1234", "newPassword": "New5678" }
```

#### POST `/api/auth/logout` 🔐
Client should discard the token.

---

### Inquiries — `/api/inquiries`

#### POST `/api/inquiries` — PUBLIC
Submit a quote request from the contact form.

**Body:**
```json
{
  "name": "John Smith",
  "company": "Health Foods Ltd",
  "email": "john@example.com",
  "phone": "+44 7700 000000",
  "country": "United Kingdom",
  "product": "Edible Himalayan Salt",
  "orderType": "Wholesale",
  "quantity": "5 tons / month",
  "market": "UK retail health food stores",
  "message": "Looking for a reliable supplier for our new product line."
}
```
**Success Response (201):**
```json
{
  "message": "Your inquiry has been received. We will reply within 24 hours.",
  "data": { "id": "6650...", "referenceNumber": "3A4B5C6D" }
}
```

#### GET `/api/inquiries` 🔐 admin/manager
Query params: `status`, `priority`, `product`, `orderType`, `isRead`, `assignedTo`, `search`, `page`, `limit`, `sort`

#### GET `/api/inquiries/stats` 🔐
Returns counts by status + unread count.

#### GET `/api/inquiries/:id` 🔐
Returns full inquiry with populated notes and assigned user.

#### PUT `/api/inquiries/:id` 🔐
Update status, priority, assignee, or read flag.
```json
{ "status": "replied", "priority": "high", "isRead": true }
```

#### POST `/api/inquiries/:id/notes` 🔐
Add a CRM note to an inquiry.
```json
{ "text": "Sent price list via email. Waiting for response." }
```

#### POST `/api/inquiries/:id/convert` 🔐
Convert an inquiry to an Order. Accepts optional order fields in body.

#### DELETE `/api/inquiries/:id` 🔐 admin only

---

### Products — `/api/products`

#### GET `/api/products` — PUBLIC
Query params: `category`, `search`, `isActive`, `isFeatured`, `page`, `limit`, `sort`

#### GET `/api/products/category/:category` — PUBLIC
`:category` = `edible` | `animal` | `bath` | `decor` | `tiles` | `bricks` | `custom`

#### GET `/api/products/:id` — PUBLIC

#### POST `/api/products` 🔐 admin/manager
`Content-Type: multipart/form-data` for image uploads.
```json
{
  "name": "Fine Grain Table Salt",
  "category": "edible",
  "description": "Ultra-fine milled Himalayan pink salt...",
  "tags": ["0-1mm", "Food Grade"],
  "specs": [{ "label": "NaCl Purity", "value": "97-99%" }],
  "packInfo": [{ "heading": "Pack Sizes", "description": "100g · 500g · 1kg" }]
}
```

#### PUT `/api/products/:id` 🔐 admin/manager
#### DELETE `/api/products/:id` 🔐 admin only

---

### FAQs — `/api/faqs`

#### GET `/api/faqs` — PUBLIC (returns only `isActive: true`)
#### GET `/api/faqs/:id` — PUBLIC
#### POST `/api/faqs` 🔐
```json
{ "question": "What is the MOQ?", "answer": "Samples from 5kg...", "order": 1 }
```
#### PUT `/api/faqs/:id` 🔐
#### DELETE `/api/faqs/:id` 🔐
#### PUT `/api/faqs/reorder` 🔐
```json
{ "items": [{ "id": "abc123", "order": 0 }, { "id": "def456", "order": 1 }] }
```

---

### Testimonials — `/api/testimonials`

#### GET `/api/testimonials` — PUBLIC
#### POST `/api/testimonials` 🔐
```json
{
  "name": "Marcus Weber",
  "company": "Health Foods Distributor",
  "location": "Germany",
  "quote": "Bin Aouf has been our go-to supplier...",
  "rating": 5,
  "initial": "M"
}
```
#### PUT `/api/testimonials/:id` 🔐
#### DELETE `/api/testimonials/:id` 🔐

---

### Orders — `/api/orders` 🔐 admin/manager

#### GET `/api/orders`
Query params: `status`, `paymentStatus`, `clientEmail`, `search`, `page`, `limit`, `sort`

#### GET `/api/orders/:id`

#### POST `/api/orders`
```json
{
  "clientName": "John Smith",
  "clientEmail": "john@example.com",
  "clientCountry": "UK",
  "items": [
    { "productName": "Fine Grain Table Salt", "quantity": "5 tons", "pricePerUnit": 320, "totalPrice": 1600 }
  ],
  "shippingTerms": "FOB",
  "totalValue": 1600,
  "currency": "USD"
}
```

#### PUT `/api/orders/:id`
```json
{ "status": "shipped", "trackingInfo": "MSCU1234567", "paymentStatus": "partial" }
```

#### POST `/api/orders/:id/notes`
```json
{ "text": "Customer confirmed delivery for 15 July." }
```

#### DELETE `/api/orders/:id` 🔐 admin only

---

### Users — `/api/users` 🔐 admin only

#### GET `/api/users`
Query: `search`, `role`, `isActive`, `page`, `limit`

#### GET `/api/users/:id`
#### POST `/api/users`
```json
{ "name": "Sara Ahmed", "email": "sara@binaouf.com", "password": "Password1", "role": "manager" }
```
#### PUT `/api/users/:id`
Accepts `multipart/form-data` with optional `avatar` file.
#### DELETE `/api/users/:id`

---

### Dashboard — `/api/dashboard`

#### GET `/api/dashboard/stats` 🔐 admin/manager
Returns aggregate counts, recent inquiries, recent orders, and chart data for the admin panel.

---

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorised (no / invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Not Found |
| 409 | Conflict (duplicate) |
| 415 | Unsupported Media Type (file upload) |
| 422 | Validation Failed |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

## Security Implemented

- `helmet` — Secure HTTP headers
- `cors` — Restricted to `CLIENT_ORIGIN`
- `express-rate-limit` — 200 req/15 min global; 20 req/15 min on auth routes
- `express-mongo-sanitize` — Strips `$` and `.` from inputs (NoSQL injection)
- `bcryptjs` — passwords hashed with cost factor 12
- JWT — Bearer token, `select: false` on password field
- Role-based access control — admin / manager / user

---

## Folder Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js               MongoDB connection + disconnect handler
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── inquiryController.js
│   │   ├── productController.js
│   │   ├── faqController.js
│   │   ├── testimonialController.js
│   │   ├── orderController.js
│   │   └── dashboardController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Inquiry.js
│   │   ├── Product.js
│   │   ├── FAQ.js
│   │   ├── Testimonial.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── inquiryRoutes.js
│   │   ├── productRoutes.js
│   │   ├── faqRoutes.js
│   │   ├── testimonialRoutes.js
│   │   ├── orderRoutes.js
│   │   └── dashboardRoutes.js
│   ├── middleware/
│   │   ├── auth.js             verifyToken + authorize(roles)
│   │   ├── errorHandler.js     Global error handler
│   │   ├── logger.js           Request logger
│   │   ├── upload.js           multer config
│   │   └── validate.js         express-validator collector
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── inquiryValidator.js
│   │   ├── productValidator.js
│   │   ├── userValidator.js
│   │   └── orderValidator.js
│   ├── utils/
│   │   ├── ApiError.js         Custom error class
│   │   ├── ApiResponse.js      Consistent response shape
│   │   ├── catchAsync.js       Async error wrapper
│   │   └── paginate.js         skip/limit/meta helper
│   ├── uploads/                File storage
│   └── app.js                  Express app setup
├── server.js                   Entry point
├── .env                        Your secrets (not committed)
├── .env.example                Template
├── package.json
└── README.md
```

---

## Frontend Integration

The React frontend's API layer is in `bin-aouf-react/src/api/`:

- `axios.js` — Configured axios instance with JWT interceptor
- `index.js` — Service functions for every module

### Example — submit contact form
```js
import { inquiryAPI } from '../api';

const result = await inquiryAPI.submit({
  name: 'John', email: 'john@example.com', country: 'UK',
  product: 'Edible Himalayan Salt', orderType: 'Wholesale',
  message: 'Looking for bulk supply.'
});
```

### Example — admin login
```js
import { authAPI } from '../api';
const { data } = await authAPI.login({ email, password });
localStorage.setItem('ba_token', data.data.token);
```

### Add backend URL to React .env
Create `bin-aouf-react/.env`:
```
VITE_API_URL=http://localhost:5000/api
```
