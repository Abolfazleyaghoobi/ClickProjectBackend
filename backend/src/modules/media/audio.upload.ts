
import path from "node:path";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import multer from "multer";
import { AppError } from "../../shared/errors/app.error";

const uploadDirectory = path.resolve(
  process.cwd(),
  "backend/upload/audio",
);

// ایجاد خودکار پوشه
mkdirSync(uploadDirectory, { recursive: true });

const allowedExtensions = new Set([
  ".mp3",
  ".wav",
  ".ogg",
  ".oga",
  ".webm",
  ".aac",
  ".m4a",
  ".mp4",
  ".flac",
  ".aiff",
  ".aif",
  ".amr",
  ".3gp",
  ".3g2",
  ".mid",
  ".midi",
  ".au",
]);

const allowedMimeTypes = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/ogg",
  "audio/webm",
  "audio/aac",
  "audio/mp4",
  "audio/x-m4a",
  "audio/flac",
  "audio/x-flac",
  "audio/aiff",
  "audio/x-aiff",
  "audio/amr",
  "audio/3gpp",
  "audio/3gpp2",
  "audio/midi",
  "audio/x-midi",
  "audio/basic",
  "application/octet-stream",
]);

export const audioUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => {
      callback(null, uploadDirectory);
    },

    filename: (_req, file, callback) => {
      const extension = path
        .extname(file.originalname)
        .toLowerCase();

      callback(null, `${randomUUID()}${extension}`);
    },
  }),

  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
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
        new AppError("فقط فایل‌های صوتی مجاز هستند", 400),
      );
      return;
    }

    callback(null, true);
  },
});
