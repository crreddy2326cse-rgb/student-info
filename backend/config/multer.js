const multer = require('multer');
const path = require('path');

// Configure multer for file upload handling
const storage = multer.memoryStorage(); // Store in memory before uploading to Cloudinary

// Accept any file type - no restrictions
const fileFilter = (req, file, cb) => {
  // Accept all files
  cb(null, true);
};

const limits = {
  fileSize: 500 * 1024 * 1024 // 500MB max (can be adjusted as needed)
};

// Upload middleware
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: limits
});

module.exports = {
  uploadSingle: upload.single('file'),
  uploadMultiple: upload.array('files', 10),
  uploadImage: upload.single('image'),
  uploadProfilePicture: upload.single('profilePictureFile')
};
