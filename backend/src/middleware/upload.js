const multer = require('multer');
const path   = require('path');
const ApiError = require('../utils/ApiError');

const ALLOWED_MIME = ['image/jpeg','image/jpg','image/png','image/webp','application/pdf'];
const MAX_BYTES    = (parseInt(process.env.MAX_FILE_SIZE_MB) || 5) * 1024 * 1024;
const UPLOAD_DIR   = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const base = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9]/g, '-')
      .substring(0, 40);
    cb(null, `${base}-${Date.now()}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  if (ALLOWED_MIME.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ApiError(415, `File type '${file.mimetype}' is not supported. Allowed: JPEG, PNG, WebP, PDF`), false);
  }
};

const upload = multer({ storage, fileFilter, limits: { fileSize: MAX_BYTES } });

module.exports = upload;
