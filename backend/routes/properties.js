const express = require('express');
const router = express.Router();
const multer = require('multer');
const Property = require('../models/Property');
const cloudinary = require('../config/cloudinary');

// Multer — store file in memory so we can stream it to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed.'));
    }
    cb(null, true);
  },
});

// Helper: upload a buffer to Cloudinary and return { url, publicId }
function uploadToCloudinary(buffer, filename) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'jta-west', public_id: filename, overwrite: true },
      (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(buffer);
  });
}

// GET /api/properties — return all listings, newest first
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json({ success: true, data: properties });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch properties.' });
  }
});

// POST /api/properties — add a new listing (admin only)
// Accepts multipart/form-data so the image file can be included
router.post('/', upload.single('image'), async (req, res) => {
  const { adminPassword, ...fields } = req.body;

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' });
  }

  try {
    let imageUrl = '';
    let imagePublicId = '';

    if (req.file) {
      const filename = `property-${Date.now()}`;
      const result = await uploadToCloudinary(req.file.buffer, filename);
      imageUrl = result.url;
      imagePublicId = result.publicId;
    }

    const property = await Property.create({ ...fields, imageUrl, imagePublicId });
    res.status(201).json({ success: true, data: property });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/properties/:id — remove listing + its Cloudinary image (admin only)
router.delete('/:id', async (req, res) => {
  const { adminPassword } = req.body;

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' });
  }

  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found.' });
    }

    // Clean up image from Cloudinary if one exists
    if (property.imagePublicId) {
      await cloudinary.uploader.destroy(property.imagePublicId).catch(() => {});
    }

    res.json({ success: true, message: 'Property removed.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete property.' });
  }
});

module.exports = router;
