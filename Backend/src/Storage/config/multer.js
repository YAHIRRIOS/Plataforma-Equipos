import multer from 'multer';
import path from 'node:path';
import crypto from 'node:crypto';

const uploadPath = path.join(process.cwd(), 'src', 'public', 'uploads', 'img');

const ALLOWED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg']);
const ALLOWED_MIMETYPES = new Set(['image/png', 'image/jpeg']);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(path.basename(file.originalname)).toLowerCase();
    const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '';
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}${safeExt}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 4 * 1024 * 1024,
    files: 1
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(path.basename(file.originalname)).toLowerCase();

    if (ALLOWED_MIMETYPES.has(file.mimetype) && ALLOWED_EXTENSIONS.has(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Formato de imagen no permitido (solo PNG, JPG, JPEG)'), false);
    }
  }
});

export default upload;
