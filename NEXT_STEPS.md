# 🎯 Your Next Steps - Complete Guide

## ✅ What's Already Done

1. ✅ All code files created (frontend + backend)
2. ✅ Dependencies installed
3. ✅ Backend server running on port 3000
4. ✅ Frontend Expo server ready
5. ✅ API endpoint `/api` working

## 🚀 What You Need to Do Now

### Step 1: Set Up MongoDB (Choose One)

#### Option A: MongoDB Atlas (Cloud - EASIEST) ⭐ **I RECOMMEND THIS**

**Why?** No installation needed, works immediately, free tier available.

1. **Sign up for MongoDB Atlas:**
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Create a free account (takes 2 minutes)

2. **Create a Free Cluster:**
   - Click "Build a Database"
   - Select "FREE" (M0) - it's free forever!
   - Choose any cloud provider (AWS, Google Cloud, Azure)
   - Pick a region close to you
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Create Database User:**
   - Go to "Database Access" (left sidebar)
   - Click "Add New Database User"
   - Authentication: "Password"
   - Username: `airbnbuser` (or any name)
   - Password: Create a strong password (SAVE THIS!)
   - Database User Privileges: "Atlas admin"
   - Click "Add User"

4. **Allow Network Access:**
   - Go to "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Your Connection String:**
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://airbnbuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   - **IMPORTANT:** Replace `<password>` with your actual password
   - Replace the `?` part with: `/airbnb-clone?retryWrites=true&w=majority`

#### Option B: Local MongoDB (If you prefer)

```bash
# Install MongoDB on macOS
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

### Step 2: Create Backend .env File

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Create `.env` file:**
   ```bash
   # On macOS/Linux
   touch .env
   
   # Or just create it in your editor
   ```

3. **Add this content to `.env`:**

   **If using MongoDB Atlas:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/airbnb-clone?retryWrites=true&w=majority
   JWT_SECRET=airbnb-clone-super-secret-jwt-key-2024-change-in-production
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   FROM_EMAIL=noreply@airbnbclone.com
   FRONTEND_URL=http://localhost:19006
   ```

   **If using Local MongoDB:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/airbnb-clone
   JWT_SECRET=airbnb-clone-super-secret-jwt-key-2024-change-in-production
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   FROM_EMAIL=noreply@airbnbclone.com
   FRONTEND_URL=http://localhost:19006
   ```

   **⚠️ IMPORTANT:** Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your actual MongoDB credentials!

### Step 3: Seed the Database (Add Test Data)

This creates test users and sample properties:

```bash
cd backend
npm run seed
```

You should see:
```
✅ Database seeded successfully!
Test Users:
Host: host@example.com / password123
Guest: guest@example.com / password123
```

### Step 4: Restart Backend Server

If your backend is running, restart it to load the new .env file:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
cd backend
npm run dev
```

You should see:
```
Server running on port 3000
MongoDB Connected: cluster0.xxxxx.mongodb.net
```

### Step 5: Test Your API

1. **Test root endpoint:**
   - Open: http://localhost:3000/api
   - You should see JSON with available endpoints

2. **Test properties:**
   - Open: http://localhost:3000/api/properties
   - You should see 3 sample properties

3. **Test login:**
   ```bash
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"guest@example.com","password":"password123"}'
   ```

### Step 6: Start Frontend

```bash
# In the root directory
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Or scan QR code with Expo Go app

## 🎉 You're Done!

Your full-stack Airbnb clone is now running!

## 📝 Test Credentials

After seeding:
- **Host:** `host@example.com` / `password123`
- **Guest:** `guest@example.com` / `password123`

## 🆘 Troubleshooting

### "MongoServerError: Authentication failed"
- Check your username/password in MONGODB_URI
- Make sure you replaced `<password>` with actual password

### "MongoNetworkError: connect ECONNREFUSED"
- If using local: Make sure MongoDB is running (`brew services start mongodb-community`)
- If using Atlas: Check network access settings

### "Cannot find module"
- Run `npm install` in backend folder

### Backend not connecting to MongoDB
- Double-check your MONGODB_URI in .env
- Make sure there are no extra spaces
- Restart the backend server

## 📚 Additional Resources

- **Detailed Setup:** See `SETUP_GUIDE.md`
- **Quick Start:** See `backend/QUICK_START.md`
- **MongoDB Atlas Docs:** https://docs.atlas.mongodb.com/

## 🚀 Optional Next Steps

1. Set up Stripe for payments (get keys from https://dashboard.stripe.com)
2. Set up Cloudinary for image uploads (get keys from https://cloudinary.com)
3. Configure email service (for sending emails)
4. Deploy to production (Heroku, Vercel, etc.)

---

**Need help?** Check the error messages in your terminal - they usually tell you exactly what's wrong!

Good luck! 🎉

