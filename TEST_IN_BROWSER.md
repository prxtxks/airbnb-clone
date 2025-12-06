# 🌐 Test Your App in Mac Browser - Step by Step

## Current Status
✅ **Backend:** Running on http://localhost:3000/api  
🔄 **Frontend:** Compiling (webpack takes 1-2 minutes)

## Step-by-Step Testing Instructions

### Step 1: Wait for Compilation
The web server is currently compiling. Wait for this message in your terminal:
```
Web is waiting on http://localhost:19006
```

### Step 2: Open Browser
Once you see the message above:
1. Open **Safari** or **Chrome** on your Mac
2. Navigate to: **http://localhost:19006**
3. Wait for the page to load (may take 10-20 seconds on first load)

### Step 3: What You Should See
You should see the **Login Screen** with:
- "Welcome Back" title
- "Login to your account" subtitle
- Email input field
- Password input field
- Login button
- "Don't have an account? Sign Up" link

### Step 4: Test Login
1. Enter email: `guest@example.com`
2. Enter password: `password123`
3. Click "Login" button
4. You should see the **Home Screen** with 3 properties

### Step 5: Explore the App
- **Home Tab:** Browse 3 sample properties
- **Search Tab:** Search for properties
- **Profile Tab:** View your profile

### Step 6: Test Property Details
1. Click on any property card
2. You should see property details with images
3. Try the "Reserve" button

## Troubleshooting

### If you see a blank page:
- Wait 10-20 more seconds (first load is slow)
- Check browser console (Cmd+Option+I) for errors
- Refresh the page (Cmd+R)

### If you see "Cannot connect":
- Make sure backend is running: `cd backend && npm run dev`
- Check backend: http://localhost:3000/api/properties

### If compilation fails:
- Check terminal for error messages
- Make sure you're in the project directory
- Try: `npx expo start --web --clear`

## Expected Behavior

✅ **Login Screen** → Enter credentials → **Home Screen** → Browse properties → **Property Details** → **Booking Screen**

## Debug Logs
Once the app loads, debug logs will be written to:
`/Users/pratik/airbnb-clone/.cursor/debug.log`

These logs help identify any runtime issues.

## Quick Test URLs

- **Frontend:** http://localhost:19006
- **Backend API:** http://localhost:3000/api
- **Properties:** http://localhost:3000/api/properties

---

**Ready to test!** Open http://localhost:19006 in your browser once compilation finishes.

