const fs = require('fs');
const path = require('path');

// Get cluster hostname from command line argument or use placeholder
const clusterHostname = process.argv[2] || 'CLUSTER_HOSTNAME';

const envContent = `PORT=3000
MONGODB_URI=mongodb+srv://mepratikchaudhari_db_user:hwawS59AQrWXiXLZ@${clusterHostname}/airbnb-clone?retryWrites=true&w=majority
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
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('\n📝 Next steps:');
  console.log('1. Get your cluster hostname from MongoDB Atlas');
  console.log('2. It looks like: cluster0.xxxxx.mongodb.net');
  console.log('3. Update MONGODB_URI in .env file with your cluster hostname');
  console.log('\nOr run: node setup-env.js YOUR_CLUSTER_HOSTNAME');
} catch (error) {
  console.error('Error creating .env file:', error.message);
  console.log('\nPlease create .env file manually with the content above.');
}

