const dns = require('dns');
const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas (or local MongoDB) using the MONGO_URI environment variable.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error('Error: MONGO_URI is not defined in environment variables.');
    console.error('Please copy server/.env.example to server/.env and set your MongoDB connection string.');
    process.exit(1);
  }

  // On some Windows setups, Node's c-ares DNS resolver defaults to 127.0.0.1,
  // which causes mongodb+srv:// SRV lookups to fail with querySrv ECONNREFUSED.
  if (mongoUri.startsWith('mongodb+srv://')) {
    const currentServers = dns.getServers();
    if (currentServers.length === 0 || currentServers.every((ip) => ip === '127.0.0.1' || ip === '::1')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
  }

  const connectWithUri = async () => {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  };

  try {
    await connectWithUri();
  } catch (error) {
    if (mongoUri.startsWith('mongodb+srv://') && error.message.includes('querySrv')) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        await connectWithUri();
        return;
      } catch (retryError) {
        console.error(`MongoDB Connection Error: ${retryError.message}`);
        process.exit(1);
      }
    }

    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
