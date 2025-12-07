# 🌐 Localhost Addresses

## Backend Server
- **URL:** http://localhost:3000
- **API Base:** http://localhost:3000/api
- **Status:** ✅ Running

### API Endpoints:
- **Root API:** http://localhost:3000/api
- **Properties:** http://localhost:3000/api/properties
- **Auth Login:** http://localhost:3000/api/auth/login
- **Auth Register:** http://localhost:3000/api/auth/register
- **Bookings:** http://localhost:3000/api/bookings
- **Reviews:** http://localhost:3000/api/reviews
- **Messages:** http://localhost:3000/api/messages

## Frontend (Expo)
- **Metro Bundler:** http://localhost:8081
- **Expo DevTools:** http://localhost:19000 (if available)
- **Status:** ✅ Starting

### How to Access:
1. **iOS Simulator:** Press `i` in the Expo terminal
2. **Android Emulator:** Press `a` in the Expo terminal
3. **Physical Device:** Scan QR code with Expo Go app
4. **Web Browser:** Press `w` in the Expo terminal (http://localhost:19006)

## Quick Test

### Test Backend:
```bash
# Test API root
curl http://localhost:3000/api

# Test properties
curl http://localhost:3000/api/properties

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"guest@example.com","password":"password123"}'
```

### Test Frontend:
- Open browser: http://localhost:19006 (if web enabled)
- Or use Expo Go app on your phone

## Test Credentials
- **Guest:** `guest@example.com` / `password123`
- **Host:** `host@example.com` / `password123`

## Notes
- Backend runs on port **3000**
- Frontend Metro bundler runs on port **8081**
- Make sure both are running before testing
- Backend must be running for frontend API calls to work

