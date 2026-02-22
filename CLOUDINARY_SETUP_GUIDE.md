# Cloudinary Integration Setup Guide

## Overview
The project has been migrated from AWS S3 to **Cloudinary** for file uploads. Cloudinary is a cloud-based media management service that's easier to set up and use compared to AWS S3.

## What Changed

### Files Modified:
1. **Created**: `backend/config/cloudinary.js` - New Cloudinary configuration
2. **Updated**: Route files to use Cloudinary instead of S3:
   - `backend/routes/studentRoutes.js`
   - `backend/routes/carouselRoutes.js`
   - `backend/routes/bannerRoutes.js`
   - `backend/routes/materialRoutes.js`
   - `backend/routes/questionPaperRoutes.js`
   - `backend/routes/announcementRoutes.js`
3. **Updated**: `.env.example` - Replaced AWS S3 with Cloudinary configuration
4. **Updated**: `.env.docker` - Replaced AWS S3 with Cloudinary configuration

### Old S3 Configuration (Removed):
```javascript
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_BUCKET_NAME
AWS_REGION
```

### New Cloudinary Configuration (Added):
```javascript
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
```

## Step-by-Step Setup

### 1. Create a Cloudinary Account (FREE)
- Visit: https://cloudinary.com/users/register/free
- Sign up with your email
- Verify your email address
- Choose a free plan (has 25GB storage per month)

### 2. Get Your Cloudinary Credentials
1. Log in to your Cloudinary Dashboard: https://cloudinary.com/console
2. You'll see your credentials on the main dashboard:
   - **Cloud Name**: Usually looks like `abc123def456`
   - **API Key**: A long string of numbers
   - **API Secret**: A long string of characters (keep this secret!)

### 3. Update Environment Variables

#### Option A: For Local Development
Edit your `.env` file in the `backend` folder:
```dotenv
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

#### Option B: For Docker Deployment
Edit your `.env.docker` file:
```dotenv
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 4. Install Dependencies
The `cloudinary` package is already in `package.json` (v1.40.0), so just reinstall if needed:
```bash
cd backend
npm install
```

### 5. Restart Your Server
- Stop the backend server
- Start it again with the new environment variables

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## How File Uploads Work Now

### Upload Flow:
1. User uploads a file through the web interface
2. File is sent to backend
3. Backend uploads file to Cloudinary
4. Cloudinary returns a secure URL
5. URL is stored in database

### Example Upload Response:
```javascript
{
  imageUrl: "https://res.cloudinary.com/your-cloud-name/image/upload/v1234567890/banners/1234567890-image.jpg"
}
```

## Key Features of Cloudinary

✅ **Easy Setup** - No complex AWS IAM configuration needed
✅ **CDN Included** - Automatic image delivery via CDN
✅ **Image Optimization** - Automatic compression and resizing
✅ **Security** - Secure URLs and controlled access
✅ **Free Plan** - 25GB storage + 25GB bandwidth per month
✅ **Advanced Features** - Transformations, filters, watermarking available

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name | `abcd1234efgh` |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key | `123456789012345` |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret | `abc123xyz_ABC123` |

## File Organization in Cloudinary

Files are automatically organized into folders:
- **banners/** - Banner and carousel images
- **files/** - Documents, PDFs, and other files

You can view all uploads in your Cloudinary Dashboard under the "Media Library".

## Troubleshooting

### Upload Fails with "Configuration is missing"
- Check that `.env` file has `CLOUDINARY_CLOUD_NAME` set
- Restart the backend server after updating `.env`

### Images Not Displaying
- Make sure the URL points to `res.cloudinary.com`
- Check browser console for CORS errors
- Verify the file still exists in Cloudinary Media Library

### API Key Errors
- Ensure you're using the correct API Key (not API Secret for authentication)
- Double-check for typos or extra spaces
- Regenerate keys in Cloudinary Dashboard if needed

## Migration from AWS S3 to Cloudinary

The old `backend/config/s3.js` file is still present but no longer used. You can:
1. **Keep it** as backup reference
2. **Delete it** if you're sure you won't need S3 again

All routes have been updated to use Cloudinary, so S3 configuration is ignored.

## Additional Resources

- **Cloudinary Docs**: https://cloudinary.com/documentation
- **Node.js SDK**: https://github.com/cloudinary/cloudinary_npm
- **Transformations Guide**: https://cloudinary.com/documentation/image_transformation_reference
- **API Reference**: https://cloudinary.com/documentation/image_upload_api_reference

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Check the server logs for detailed error messages
3. Verify your Cloudinary credentials are correct
4. Ensure your Cloudinary account is not out of quota
5. Contact Cloudinary support: https://support.cloudinary.com

---

**Integration Date**: February 22, 2026
**Status**: ✅ Complete - Ready for use
