# Airbnb Clone

## Project Name
Airbnb Clone

## Description
A full-stack Airbnb clone application built with React Native (Expo) for the frontend and Node.js/Express for the backend. The app allows users to browse properties, make bookings, process payments, and communicate with hosts. It includes features like property search with filters, date and guest selection, detailed property pages with maps, host profiles, reviews, and a complete booking system.

## Tech Stack
- **Frontend:** React Native (Expo), Redux Toolkit, React Navigation, Axios
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Payments:** Stripe
- **Database:** MongoDB Atlas
- **Image Storage:** Cloudinary
- **Real-time Communication:** Socket.io
- **Maps:** React Native Maps
- **Email:** Nodemailer

## Dependencies

### Frontend Dependencies
- expo (~49.0.0)
- react (18.2.0)
- react-native (0.72.10)
- @react-navigation/native (^6.1.9)
- @react-navigation/stack (^6.3.20)
- @react-navigation/bottom-tabs (^6.5.11)
- @reduxjs/toolkit (^1.9.7)
- react-redux (^8.1.3)
- axios (^1.6.2)
- react-native-maps (1.7.1)
- @stripe/stripe-react-native (0.28.0)
- @react-native-community/datetimepicker (7.2.0)
- date-fns (^2.30.0)
- @react-native-async-storage/async-storage (1.18.2)

### Backend Dependencies
- express (^4.18.2)
- mongoose (^7.6.3)
- bcryptjs (^2.4.3)
- jsonwebtoken (^9.0.2)
- dotenv (^16.3.1)
- cors (^2.8.5)
- multer (^1.4.5-lts.1)
- cloudinary (^1.41.0)
- stripe (^14.5.0)
- nodemailer (^6.9.7)
- express-validator (^7.0.1)
- socket.io (^4.6.1)
- nodemon (^3.0.1) - dev dependency

## How to Run

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB
- Expo CLI installed globally: `npm install -g expo-cli`
- Stripe account (for payment processing)
- Cloudinary account (for image uploads)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd airbnb-clone
```

### Step 2: Install Frontend Dependencies
```bash
npm install
```

### Step 3: Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory:
```
EXPO_PUBLIC_API_URL=http://127.0.0.1:3000/api
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

Create a `.env` file in the `backend` directory:
```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_password
FROM_EMAIL=noreply@airbnbclone.com
FRONTEND_URL=http://localhost:19006
```

### Step 5: Start the Backend Server
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:3000`

### Step 6: Start the Frontend (in a new terminal)
```bash
# From the root directory
npm start
```

### Step 7: Run the Application
- For iOS Simulator: Press `i` in the Expo terminal or scan QR code with Expo Go app
- For Android Emulator: Press `a` in the Expo terminal or scan QR code
- For Web Browser: Press `w` in the Expo terminal or visit the URL shown

### Step 8: Seed the Database (Optional)
```bash
cd backend
npm run seed
```

This will create sample users and properties for testing.

## Sample Login
- **Email:** guest@example.com
- **Password:** password123

## Additional Notes
- Make sure MongoDB is running and accessible
- For iOS simulator, use `127.0.0.1` instead of `localhost` in API URLs
- The app supports filtering by dates, guests, price, amenities, and more
- Property details include maps, host profiles, reviews, and booking functionality
