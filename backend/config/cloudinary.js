const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv');

dotenv.config();

let isCloudinaryConfigured = false;

if (
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
  isCloudinaryConfigured = true;
  console.log('Cloudinary successfully configured.');
} else {
  console.log('---');
  console.log('WARNING: Cloudinary credentials missing in .env.');
  console.log('Image uploads will fallback to local disk storage (/uploads directory).');
  console.log('---');
}

module.exports = {
  cloudinary,
  isCloudinaryConfigured
};
