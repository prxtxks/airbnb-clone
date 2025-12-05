# 🔧 MongoDB Atlas Setup - Quick Guide

## Step 1: Get Your Cluster Connection String

1. Go to your MongoDB Atlas dashboard
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. You'll see a connection string like:
   ```
   mongodb+srv://mepratikchaudhari_db_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **Copy the cluster hostname** (the part after @ and before /)
   - Example: `cluster0.abc123.mongodb.net`
   - This is what you need!

## Step 2: Create .env File

**Option A: Use the setup script (Easiest)**

```bash
cd backend
node setup-env.js YOUR_CLUSTER_HOSTNAME
```

Replace `YOUR_CLUSTER_HOSTNAME` with your actual cluster hostname (e.g., `cluster0.abc123.mongodb.net`)

**Option B: Create manually**

1. Create a file named `.env` in the `backend` folder
2. Copy and paste this content:

```env
PORT=3000
MONGODB_URI=mongodb+srv://mepratikchaudhari_db_user:hwawS59AQrWXiXLZ@YOUR_CLUSTER_HOSTNAME/airbnb-clone?retryWrites=true&w=majority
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

3. **Replace `YOUR_CLUSTER_HOSTNAME`** with your actual cluster hostname from Step 1

## Step 3: Verify Connection

```bash
cd backend
npm run dev
```

You should see:
```
Server running on port 3000
MongoDB Connected: YOUR_CLUSTER_HOSTNAME
```

## Step 4: Seed the Database

```bash
npm run seed
```

## ✅ Done!

Your MongoDB is now connected and ready to use!

