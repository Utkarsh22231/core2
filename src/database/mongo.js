import mongoose from 'mongoose';
import logger from '../utils/logger.js';
import settings from '../config/settings.js';

export async function connectDatabase() {
  try {
    await mongoose.connect(settings.mongoUri, {
      autoIndex: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    logger.success('Connected to MongoDB successfully');
    return true;
  } catch (error) {
    logger.error(`Failed to connect to MongoDB: ${error.message}`);
    return false;
  }
}

mongoose.connection.on('error', (error) => {
  logger.error(`MongoDB connection error: ${error.message}`);
});

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected. Attempting to reconnect...');
});

mongoose.connection.on('reconnected', () => {
  logger.success('MongoDB reconnected successfully');
});

export default mongoose;
