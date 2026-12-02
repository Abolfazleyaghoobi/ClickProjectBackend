
import path from "node:path";
import { existsSync, mkdirSync } from "node:fs";
import multer from "multer";
import { AppError } from "../../shared/errors/app.error";

const uploadDirectory = path.resolve(
  process.cwd(),
  "backend/upload/archives",
);

// ایجاد خودکار پوشه در صورت وجود نداشتن
if (!existsSync(uploadDirectory)) {
  mkdirSync(uploadDirectory, { recursive: true });
}

const allowedExtensions = new Set([".zip", ".rar"]);

const allowedMimeTypes = new Set([
  "application/zip",
  "application/x-zip-compressed",
  "application/vnd.rar",
  "application/x-rar-compressed",
  "application/octet-stream",
]);

export const archiveUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => {
      callback(null, uploadDirectory);
    },

    filename: (_req, file, callback) => {
      const originalName = path.basename(file.originalname);

      callback(null, originalName);
    },
  }),

  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB
  },

  fileFilter: (_req, file, callback) => {
    const extension = path
      .extname(file.originalname)
      .toLowerCase();

    if (
      !allowedExtensions.has(extension) ||
      !allowedMimeTypes.has(file.mimetype)
    ) {
      callback(
        new AppError("فقط فایل‌های ZIP و RAR مجاز هستند", 400),
      );
      return;
    }

    callback(null, true);
  },
});
