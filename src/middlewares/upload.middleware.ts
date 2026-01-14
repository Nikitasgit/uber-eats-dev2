import type { Request } from "express";
import multer, { type FileFilterCallback } from "multer";
import { v4 } from "uuid";

const uploadImage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "images");
  },
  filename: (req, file, cb) => {
    cb(null, `${v4()}_${file.originalname.split(" ").join("_")}`);
  },
});
const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (!allowedTypes.includes(file.mimetype)) {
    cb(new Error("Invalid file type"));
  }
  cb(null, true);
};

const uploadImagesMiddleware = multer({
  storage: uploadImage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
}).array("images", 10);

const uploadImageMiddleware = multer({
  storage: uploadImage,
  fileFilter: fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 },
}).single("image");

export { uploadImagesMiddleware, uploadImageMiddleware };
