
import type { Request, Response, NextFunction } from "express";
import { readFile, unlink } from "node:fs/promises";
import path from "node:path";
import { AppError } from "../../shared/errors/app.error";

const isValidAudio = (buffer: Buffer, extension: string): boolean => {
  switch (extension) {
    case ".mp3":
      return (
        buffer.length >= 3 &&
        (
          buffer.toString("ascii", 0, 3) === "ID3" ||
          (buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0)
        )
      );

    case ".wav":
      return (
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WAVE"
      );

    case ".ogg":
    case ".oga":
      return buffer.toString("ascii", 0, 4) === "OggS";

    case ".webm":
      return (
        buffer.length >= 4 &&
        buffer[0] === 0x1a &&
        buffer[1] === 0x45 &&
        buffer[2] === 0xdf &&
        buffer[3] === 0xa3
      );

    case ".flac":
      return buffer.toString("ascii", 0, 4) === "fLaC";

    case ".aac":
      return (
        buffer.length >= 2 &&
        buffer[0] === 0xff &&
        (buffer[1] & 0xf6) === 0xf0
      );

    case ".m4a":
    case ".mp4":
    case ".3gp":
    case ".3g2":
      return (
        buffer.length >= 12 &&
        buffer.toString("ascii", 4, 8) === "ftyp"
      );

    case ".aiff":
    case ".aif":
      return (
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "FORM" &&
        ["AIFF", "AIFC"].includes(
          buffer.toString("ascii", 8, 12),
        )
      );

    case ".amr":
      return buffer.toString("ascii", 0, 6) === "#!AMR\n";

    case ".mid":
    case ".midi":
      return buffer.toString("ascii", 0, 4) === "MThd";

    case ".au":
      return buffer.toString("ascii", 0, 4) === ".snd";

    default:
      return false;
  }
};

export const validateAudioContent = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.file) {
      next();
      return;
    }

    const extension = path
      .extname(req.file.originalname)
      .toLowerCase();

    const buffer = await readFile(req.file.path);

    if (!isValidAudio(buffer, extension)) {
      await unlink(req.file.path);

      throw new AppError("محتوای فایل صوتی معتبر نیست", 400);
    }

    next();
  } catch (error) {
    next(error);
  }
};
