const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/premium-agency';
  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('---');
    console.log('WARNING: Failed to connect to MongoDB.');
    console.log('Starting in-memory MongoDB fallback server (v4.4.24)...');
    try {
      const mongod = await MongoMemoryServer.create({
        binary: {
          version: '4.4.24',
        }
      });
      const uri = mongod.getUri();
      console.log(`MongoMemoryServer started at: ${uri}`);
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB Connected (In-Memory Fallback): ${conn.connection.host}`);
    } catch (fallbackError) {
      console.error(`Failed to start/connect to In-Memory MongoDB Fallback: ${fallbackError.message}`);
      console.log('The backend will continue running, but database operations will fail.');
    }
    console.log('---');
  }
};

module.exports = connectDB;
