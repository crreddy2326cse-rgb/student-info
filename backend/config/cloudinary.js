const cloudinary = require('cloudinary').v2;
const logger = require('./logger');

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'your-cloud-name',
  api_key: process.env.CLOUDINARY_API_KEY || 'your-api-key',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'your-api-secret'
});

// Upload file to Cloudinary
const uploadFileToS3 = async (fileBuffer, fileName, mimeType) => {
  try {
    if (!cloudinary.config().cloud_name) {
      throw new Error('Cloudinary configuration is missing.');
    }

    // Upload file to Cloudinary using buffer
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',
          public_id: `files/${Date.now()}-${fileName.replace(/\.[^/.]+$/, '')}`,
          folder: 'files'
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      
      stream.end(fileBuffer);
    });

    const fileUrl = result.secure_url;
    logger.info(`File uploaded to Cloudinary: ${fileUrl}`);
    return fileUrl;
  } catch (error) {
    logger.error('Error uploading to Cloudinary:', error);
    throw error;
  }
};

// Upload image to Cloudinary
const uploadImageToS3 = async (file, keyPath) => {
  try {
    if (!cloudinary.config().cloud_name) {
      throw new Error('Cloudinary configuration is missing.');
    }

    // Handle both multer file object and buffer
    const fileBuffer = file.buffer || file;
    const fileName = (file.originalname || 'upload').replace(/\.[^/.]+$/, '');
    const finalKeyPath = keyPath || `banners/${Date.now()}-${fileName}`;

    // Upload image to Cloudinary using buffer
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',
          public_id: finalKeyPath,
          folder: 'banners'
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      
      stream.end(fileBuffer);
    });

    const imageUrl = result.secure_url;
    logger.info(`Image uploaded to Cloudinary: ${imageUrl}`);
    return imageUrl;
  } catch (error) {
    logger.error('Error uploading image to Cloudinary:', error);
    throw error;
  }
};

// Delete file from Cloudinary
const deleteFileFromS3 = async (fileUrl) => {
  try {
    if (!cloudinary.config().cloud_name || !fileUrl) {
      return;
    }

    // Extract public_id from Cloudinary URL
    // URL format: https://res.cloudinary.com/cloud_name/image/upload/v1234567890/public_id.jpg
    const urlParts = fileUrl.split('/');
    const fileName = urlParts[urlParts.length - 1];
    const publicId = fileName.replace(/\.[^/.]+$/, '');
    
    // Construct the full public_id with folder if present
    let fullPublicId = publicId;
    if (fileUrl.includes('/files/')) {
      fullPublicId = `files/${publicId}`;
    } else if (fileUrl.includes('/banners/')) {
      fullPublicId = `banners/${publicId}`;
    }

    await cloudinary.uploader.destroy(fullPublicId);
    logger.info(`File deleted from Cloudinary: ${fileUrl}`);
  } catch (error) {
    logger.error('Error deleting from Cloudinary:', error);
    // Don't throw - continue even if deletion fails
  }
};

module.exports = {
  uploadFileToS3,
  uploadImageToS3,
  deleteFileFromS3,
  cloudinary
};
