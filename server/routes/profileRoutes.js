// server/routes/profileRoutes.js
const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${req.user.id}-${Date.now()}-${file.originalname}`)
});
const fileFilter = (_req, file, cb) => {
  const ok = ["image/png", "image/jpeg", "image/jpg", "image/webp"].includes(file.mimetype);
  cb(null, ok);
};
const upload = multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } });

router.patch("/image", auth, upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Image required" });
  const base = process.env.API_BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
  const imageUrl = `${base}/uploads/${req.file.filename}`;
  const user = await User.findByIdAndUpdate(req.user.id, { imageUrl }, { new: true });
  res.json({ imageUrl: user.imageUrl });
});

module.exports = router;
