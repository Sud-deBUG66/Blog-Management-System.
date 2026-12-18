
import multer from "multer";
import path from "path";
import crypto from "crypto";
import { fileTypeFromFile } from "file-type";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/blog-images");
    },

    filename: (req, file, cb) => {
        const uniqueName = crypto.randomUUID();
        cb(null, uniqueName + path.extname(file.originalname).toLowerCase());
    }
});

const allowedTypes = {
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
    "image/webp": [".webp"]
};

const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (
        !allowedTypes[file.mimetype] ||
        !allowedTypes[file.mimetype].includes(extension)
    ) {
        return cb(new Error("Only JPG, PNG and WEBP images are allowed!"));
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1
    }
});

export async function verifyUploadedImage(req, res, next) {
    if (!req.file) return next();

    try {
        const detected = await fileTypeFromFile(req.file.path);

        const valid =
            detected &&
            allowedTypes[detected.mime]?.includes(
                path.extname(req.file.originalname).toLowerCase()
            );

        if (!valid) {
            const fs = await import("fs/promises");
            await fs.unlink(req.file.path);
            return res.status(400).send("Invalid image file content");
        }

        next();

    } catch (error) {
        console.error("Image verification error:", error);

        const fs = await import("fs/promises");
        await fs.unlink(req.file.path).catch(() => {});

        res.status(400).send("Unable to verify image");
    }
}

export default upload;
