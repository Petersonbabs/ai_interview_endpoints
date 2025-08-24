import { Request } from "express";
import multer from "multer";
import { FileFilterCallback } from 'multer';
import path from "path";

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req: Request, file: any, cb: (first: null, name: string) => void) => {
    cb(null, `upload-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB size limit
  fileFilter: (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }
    cb(null, true);
  }
});

export default upload;
