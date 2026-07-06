import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

console.log('Attempting to connect to MongoDB...');
console.log('URI:', MONGODB_URI.replace(/:([^:@]{4})[^:@]*@/, ':****@')); // Hide password

// Set connection timeout
const options = {
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
};

mongoose.connect(MONGODB_URI, options)
.then(() => {
  console.log('✅ MongoDB Atlas Connected Successfully');
  console.log('Database:', mongoose.connection.name);
  mongoose.connection.close();
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  console.error('Full error details:', err);
  process.exit(1);
});