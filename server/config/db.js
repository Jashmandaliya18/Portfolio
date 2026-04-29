const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jash-portfolio';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.log('The app will still work, but contact form submissions won\'t be saved.');
    console.log('Make sure MongoDB is running or set MONGO_URI environment variable.\n');
  }
};

module.exports = connectDB;
