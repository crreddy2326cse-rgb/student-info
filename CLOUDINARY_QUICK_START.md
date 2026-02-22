# Cloudinary Setup Checklist ✅

## Quick Start (5 minutes)

### Step 1: Create Cloudinary Account
- [ ] Go to https://cloudinary.com/users/register/free
- [ ] Sign up with your email
- [ ] Verify your email
- [ ] Login to dashboard

### Step 2: Get Credentials
- [ ] Open https://cloudinary.com/console
- [ ] Copy **Cloud Name**
- [ ] Copy **API Key**  
- [ ] Copy **API Secret** (Keep it private!)

### Step 3: Update Backend Configuration
Choose your deployment method:

#### For Local Development:
- [ ] Open `backend/.env` file
- [ ] Add these lines:
```
CLOUDINARY_CLOUD_NAME=your-cloud-name-here
CLOUDINARY_API_KEY=your-api-key-here
CLOUDINARY_API_SECRET=your-api-secret-here
```
- [ ] Save the file

#### For Docker Deployment:
- [ ] Open `.env.docker` file
- [ ] Add the same three lines above
- [ ] Save the file

### Step 4: Restart Backend Server
```bash
cd backend
npm install
npm start
```

- [ ] Server starts without errors
- [ ] Check console for: "Server running on port 5000"

### Step 5: Test Upload
- [ ] Open admin app (http://localhost:3000)
- [ ] Try uploading a banner/carousel image
- [ ] Image uploads successfully
- [ ] Image displays in the app

### Step 6: Verify in Cloudinary Dashboard
- [ ] Go to https://cloudinary.com/console
- [ ] Click "Media Library"
- [ ] You should see uploaded files in folders:
   - `banners/` folder for images
   - `files/` folder for documents

---

## What Changed?

| Aspect | Before | After |
|--------|--------|-------|
| **Service** | AWS S3 | Cloudinary |
| **Setup** | Complex | Simple (3 values) |
| **Cost** | Pay per GB | Free 25GB/month |
| **Files Modified** | 1 config file | 1 config file + 6 routes |
| **Routes Updated** | - | carouselRoutes, bannerRoutes, etc |

---

## File Changes

### ✅ Created:
- `backend/config/cloudinary.js` - New Cloudinary configuration

### ✅ Updated:
- `backend/routes/studentRoutes.js` - Now uses Cloudinary
- `backend/routes/carouselRoutes.js` - Now uses Cloudinary
- `backend/routes/bannerRoutes.js` - Now uses Cloudinary
- `backend/routes/materialRoutes.js` - Now uses Cloudinary
- `backend/routes/questionPaperRoutes.js` - Now uses Cloudinary
- `backend/routes/announcementRoutes.js` - Now uses Cloudinary
- `backend/.env.example` - Added Cloudinary config
- `.env.docker` - Added Cloudinary config

### ℹ️ Still Present (Not Used):
- `backend/config/s3.js` - Old AWS S3 config (you can delete this)

---

## Environment Variables

Copy-paste template:

```dotenv
# Cloudinary Configuration (FOR FILE UPLOADS)
# Get credentials from: https://cloudinary.com/console
CLOUDINARY_CLOUD_NAME=your-actual-cloud-name-here
CLOUDINARY_API_KEY=your-actual-api-key-here
CLOUDINARY_API_SECRET=your-actual-api-secret-here
```

---

## Troubleshooting

### ❌ "Cloudinary configuration is missing"
**Solution**: Check `.env` file has all three variables set with correct values

### ❌ Images not uploading
**Solution**: 
- Verify credentials in .env are correct (copy from Cloudinary console)
- Restart backend server after updating .env
- Check browser console for errors

### ❌ "Cloudinary uploader.upload_stream is not a function"
**Solution**: Ensure `cloudinary` npm package is installed:
```bash
cd backend
npm install cloudinary
```

### ❌ Uploaded files not appearing in Cloudinary
**Solution**:
- Check Media Library in Cloudinary Dashboard
- Make sure you're logged into correct account
- Verify API key/secret are correct

---

## Support

📖 **Full Guide**: Read `CLOUDINARY_SETUP_GUIDE.md` for detailed instructions
📋 **Summary**: Read `CLOUDINARY_INTEGRATION_SUMMARY.md` for complete changes
🌐 **Help**: https://support.cloudinary.com

---

## Free Plan Features

✅ 25 GB storage per month
✅ 25 GB bandwidth per month
✅ Automatic CDN delivery
✅ Image optimization
✅ Unlimited transformations
✅ Web-based UI

---

**Status**: Ready to use
**Date**: February 22, 2026

Go to Step 1 above and start setting up! 🚀
