import mongoose from 'mongoose';

class Database {
  async connect() {
    if (mongoose.connection.readyState === 1) {
      return;
    }

    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    mongoose.set('strictQuery', true);

    await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  }

  async disconnect() {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
}

export default new Database();
