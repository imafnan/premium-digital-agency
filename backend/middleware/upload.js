const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage Configuration (stores locally first)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File Filter for Images
const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|webp|gif/;
  const mimetype = filetypes.test(file.mimetype);
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only image files (jpg, jpeg, png, webp, gif) are allowed!'));
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

/**
 * Uploads a local file to Cloudinary (if configured) or returns local static path.
 * Deletes the local file if successfully uploaded to Cloudinary.
 * @param {Object} file - Multer file object
 * @param {Object} req - Express request object (to construct local host url)
 * @returns {Promise<{url: string, publicId: string}>}
 */
const uploadToCloudinaryOrLocal = async (file, req) => {
  if (!file) return { url: '', publicId: '' };

  if (isCloudinaryConfigured) {
    try {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: 'premium_digital_agency'
      });
      // Delete temporary local file
      fs.unlinkSync(file.path);
      return {
        url: result.secure_url,
        publicId: result.public_id
      };
    } catch (error) {
      console.error('Cloudinary Upload Error:', error);
      // Fallback to local file if Cloudinary fails
    }
  }

  // Fallback to local server URL
  const serverUrl = `${req.protocol}://${req.get('host')}`;
  const localUrl = `${serverUrl}/uploads/${file.filename}`;
  return {
    url: localUrl,
    publicId: file.filename
  };
};

/**
 * Deletes an image from Cloudinary or local disk.
 * @param {string} publicId - Cloudinary public id or local file name
 */
const deleteFromStorage = async (publicId) => {
  if (!publicId) return;

  if (isCloudinaryConfigured && !publicId.includes('.')) {
    try {
      await cloudinary.uploader.destroy(publicId);
      console.log(`Cloudinary image destroyed: ${publicId}`);
      return;
    } catch (error) {
      console.error('Cloudinary Delete Error:', error);
    }
  }

  // Delete local file if it exists
  const localFilePath = path.join(__dirname, '../uploads', publicId);
  if (fs.existsSync(localFilePath)) {
    try {
      fs.unlinkSync(localFilePath);
      console.log(`Local file deleted: ${publicId}`);
    } catch (error) {
      console.error('Local Delete Error:', error);
    }
  }
};

module.exports = {
  upload,
  uploadToCloudinaryOrLocal,
  deleteFromStorage
};
