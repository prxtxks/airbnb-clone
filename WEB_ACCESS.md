# 🌐 Frontend Web Access

## Your Frontend URLs

### Primary Web URL:
**http://localhost:19006**

### Alternative (if 19006 doesn't work):
**http://localhost:8081** (Metro bundler)

## Status Check

The web server is starting. It may take 30-60 seconds to compile.

### How to Check:
1. Open: http://localhost:19006
2. You should see the login screen
3. If you see "Loading..." or blank page, wait a bit more

## If Web Doesn't Work

### Option 1: Use Expo Go App (Recommended for Mobile)
1. Install "Expo Go" on your phone
2. Check your terminal for QR code
3. Scan QR code with Expo Go app
4. App will load on your phone

### Option 2: Use Simulator
- Press `i` in terminal for iOS simulator
- Press `a` in terminal for Android emulator

### Option 3: Check Terminal Output
- Look for any error messages
- The web server should show compilation progress
- Wait for "Web is waiting on http://localhost:19006"

## Test Credentials
- Email: `guest@example.com`
- Password: `password123`

## Troubleshooting

If http://localhost:19006 shows nothing:
1. Wait 30-60 seconds for compilation
2. Check terminal for errors
3. Try refreshing the page
4. Check if port 19006 is actually running: `lsof -ti:19006`

## Backend (Working ✅)
- http://localhost:3000/api/properties (shows 3 properties)

