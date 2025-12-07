# 🚀 How to Start Your App

## Quick Start

### 1. Start Backend (if not running)
```bash
cd backend
npm run dev
```
You should see: `Server running on port 3000` and `MongoDB Connected`

### 2. Start Frontend
```bash
# In root directory
npm start
```

### 3. Open the App

**Option A: iOS Simulator**
- Press `i` in the Expo terminal

**Option B: Android Emulator**
- Press `a` in the Expo terminal

**Option C: Physical Device**
- Install "Expo Go" app on your phone
- Scan the QR code shown in terminal

## What You'll See

1. **Login Screen** (first time)
   - Email: `guest@example.com`
   - Password: `password123`

2. **Home Screen** (after login)
   - 3 sample properties
   - Search and filter options
   - Category filters

3. **Navigation**
   - Bottom tabs: Home, Search, Profile
   - Tap properties to see details
   - Create bookings, view profile, etc.

## If You See Errors

### "Cannot connect to API"
- Make sure backend is running: `cd backend && npm run dev`
- Check backend is on port 3000
- Verify `.env` has: `EXPO_PUBLIC_API_URL=http://localhost:3000/api`

### "Metro bundler errors"
- Clear cache: `npm start --clear`
- Restart: Stop (Ctrl+C) and run `npm start` again

### "Module not found"
- Run: `npm install`
- Then: `npx expo install --fix`

## All Fixed Issues ✅

1. ✅ Package versions compatible with Expo SDK 49
2. ✅ File watcher limit increased
3. ✅ Stripe provider configured (optional)
4. ✅ Cache cleared
5. ✅ All imports verified
6. ✅ API connection configured

## Test Credentials

- **Guest:** `guest@example.com` / `password123`
- **Host:** `host@example.com` / `password123`

## Enjoy Your App! 🎉

Your full-stack Airbnb clone is ready to use!

