# 🚀 Complete Setup Guide for Airbnb Clone

## Step 1: Set Up MongoDB (Choose One Option)

### Option A: MongoDB Atlas (Cloud - EASIEST for Beginners) ⭐ Recommended

1. **Create a free account:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account (no credit card required)

2. **Create a cluster:**
   - Click "Build a Database"
   - Choose "FREE" (M0) tier
   - Select a cloud provider and region (choose closest to you)
   - Click "Create"

3. **Set up database access:**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Set privileges to "Atlas admin"
   - Click "Add User"

4. **Set up network access:**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get your connection string:**
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/...`)
   - Replace `<password>` with your actual password
   - Replace `<dbname>` with `airbnb-clone`

6. **Update your .env file:**
   ```bash
   cd backend
   # Edit .env file and paste your MongoDB Atlas connection string
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster.mongodb.net/airbnb-clone?retryWrites=true&w=majority
   ```

### Option B: Local MongoDB (If you prefer local setup)

1. **Install MongoDB:**
   ```bash
   # On macOS with Homebrew
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Start MongoDB
   brew services start mongodb-community
   ```

2. **Verify it's running:**
   ```bash
   mongosh
   # If this works, MongoDB is running!
   ```

3. **Your .env already has the local connection string:**
   ```
   MONGODB_URI=mongodb://localhost:27017/airbnb-clone
   ```

## Step 2: Configure Backend Environment

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **The .env file is already created**, but you should update it with:
   - Your MongoDB connection string (from Step 1)
   - A secure JWT secret (any random string)
   - Optional: Stripe keys, Cloudinary keys (can add later)

3. **The current .env has default values that work for local development**

## Step 3: Seed the Database (Add Test Data)

Run the seed script to create test users and properties:

```bash
cd backend
node scripts/seed.js
```

This will create:
- A host user: `host@example.com` / `password123`
- A guest user: `guest@example.com` / `password123`
- 3 sample properties

## Step 4: Test Your Backend API

1. **Make sure your backend is running:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Test the API endpoints:**

   ```bash
   # Test root endpoint
   curl http://localhost:3000/api
   
   # Test properties endpoint
   curl http://localhost:3000/api/properties
   
   # Test login
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"guest@example.com","password":"password123"}'
   ```

## Step 5: Configure Frontend

1. **Update frontend .env (if needed):**
   ```bash
   # In root directory
   EXPO_PUBLIC_API_URL=http://localhost:3000/api
   ```

2. **Start the frontend:**
   ```bash
   npm start
   ```

## Step 6: Test the Full Stack

1. **Backend should be running on:** `http://localhost:3000`
2. **Frontend should be running on:** Expo DevTools
3. **Open the app** on your phone/simulator
4. **Try logging in** with:
   - Email: `guest@example.com`
   - Password: `password123`

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoServerError: Authentication failed"**
- Check your username and password in the connection string
- Make sure you replaced `<password>` with your actual password

**Error: "MongoNetworkError: connect ECONNREFUSED"**
- If using local MongoDB: Make sure MongoDB is running (`brew services start mongodb-community`)
- If using Atlas: Check your network access settings

**Error: "MongooseServerSelectionError"**
- Check your internet connection
- Verify your MongoDB Atlas cluster is running
- Check your IP address is whitelisted in Atlas

### Backend Server Issues

**Error: "Cannot find module"**
- Run `npm install` in the backend folder
- Make sure all dependencies are installed

**Port 3000 already in use**
- Change PORT in .env to another number (e.g., 3001)
- Or kill the process using port 3000: `lsof -ti:3000 | xargs kill`

### Frontend Issues

**API calls failing**
- Make sure backend is running
- Check `EXPO_PUBLIC_API_URL` in .env matches your backend URL
- Check CORS settings in backend (should allow all origins in development)

## Next Steps After Setup

1. ✅ Test all API endpoints
2. ✅ Create your own user account
3. ✅ Add a property as a host
4. ✅ Make a test booking
5. ✅ Set up Stripe for payments (optional)
6. ✅ Set up Cloudinary for image uploads (optional)
7. ✅ Configure email service (optional)

## Need Help?

- Check the backend logs for error messages
- Check the browser/Expo console for frontend errors
- Verify all environment variables are set correctly
- Make sure MongoDB is accessible

Happy coding! 🎉

