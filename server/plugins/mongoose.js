import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: process.cwd() + '/.env' });

const MONGODB_URI = process.env.MONGODB_URI;

export default defineNitroPlugin(async (nitroApp) => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
});
