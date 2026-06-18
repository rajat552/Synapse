const mongoose = require('mongoose');
const config = require('../config');

// Connect to MongoDB
const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    const conn = await mongoose.connect(config.mongodbUri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Primary Connection Error: ${error.message}`);
    console.log('Attempting to connect to local fallback MongoDB (mongodb://127.0.0.1:27017/synapse)...');
    try {
      const localConn = await mongoose.connect('mongodb://127.0.0.1:27017/synapse', {
        serverSelectionTimeoutMS: 3000
      });
      console.log(`MongoDB Connected to Local Fallback: ${localConn.connection.host}`);
    } catch (localError) {
      console.error(`Local Fallback MongoDB Connection Error: ${localError.message}`);
      console.log('⚠️ Database is offline. The server will run, but database endpoints will be unavailable until a connection is established.');
      // Do NOT call process.exit(1) so that backend endpoints and health check can still be served.
    }
  }
};

module.exports = connectDB;