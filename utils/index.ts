import cloudinary from "./cloudinary.ts";
import upload from "./multer.ts";

// Example Utility Function
export const demoUtil = (): string => {
  return "Utility function working!";
};

export { cloudinary, upload };
