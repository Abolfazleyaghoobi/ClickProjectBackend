

import path from "node:path";
import { randomUUID } from "node:crypto";
import { AppError } from "../../shared/errors/app.error";
import multer from "multer";


const uploadDirectory = path.resolve(
  process.cwd(),
  "backend/upload/transactions",
);

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/bmp",
  "image/tiff",
  "image/avif",
  "image/heic",
  "image/heif",
  "image/x-icon",
]);

export const imageUploadTransaction = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => {
      callback(null, uploadDirectory);
    },
    filename: (_req, file, callback) => {
      const extension = path.extname(file.originalname).toLowerCase();
      callback(null, `${randomUUID()}${extension}`);
    },
  }),
  limits: {
    fileSize: 1 * 1024 * 1024
  },
  fileFilter: (_req, file, callback) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      callback(
        new AppError("فقط تصاویر webp مجاز می باشند", 400),
      );
      return;
    }

    callback(null, true);
  },
});
