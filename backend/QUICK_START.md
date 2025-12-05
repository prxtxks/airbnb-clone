# 🚀 Quick Start Guide

## Step 1: Set Up MongoDB Atlas (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a FREE cluster (M0 tier)
4. Create a database user (save username/password!)
5. Add IP address: Click "Allow Access from Anywhere"
6. Get connection string: Database → Connect → Connect your application
7. Copy the connection string

## Step 2: Configure Environment

Create a `.env` file in the `backend` folder:

```bash
cd backend
```

Create `.env` file with this content (replace with your MongoDB connection string):

```env
PORT=3000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/airbnb-clone?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-key-change-this
```

**Important:** Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your actual MongoDB Atlas credentials!

## Step 3: Seed the Database

```bash
npm run seed
```

This creates test users and properties.

## Step 4: Start the Backend

```bash
npm run dev
```

You should see: `Server running on port 3000` and `MongoDB Connected`

## Step 5: Test It!

Open your browser and go to: http://localhost:3000/api

You should see a JSON response with available endpoints!

## Test Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"guest@example.com","password":"password123"}'
```

## That's It! 🎉

Your backend is now running. Check `SETUP_GUIDE.md` for more detailed instructions.

