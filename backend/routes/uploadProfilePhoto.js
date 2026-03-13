const express = require("express");
const router = express.Router();
const { upload } = require("../middleware/uploadMiddleware");

router.post("/upload-profile-photo", upload.single("photo"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const photoPath = `/uploads/${req.file.filename}`;

  res.json({
    photoPath,
  });
});

module.exports = router;

