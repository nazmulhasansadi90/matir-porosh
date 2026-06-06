import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

// Cache the mongoose connection across serverless function invocations.
// Vercel reuses the Node process between warm invocations, so caching the
// connection avoids the cold-start hit of opening a new Mongo connection
// on every request.
type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongoose = global as unknown as { _mongoose?: MongooseCache };
const cached: MongooseCache =
  globalForMongoose._mongoose ?? (globalForMongoose._mongoose = { conn: null, promise: null });

const connectDB = async (): Promise<typeof mongoose> => {
  if (cached.conn) return cached.conn;

  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    throw new Error('MONGO_URI is not defined in environment variables');
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoURI, { bufferCommands: false })
      .then((m) => {
        console.log('✅ MongoDB connected successfully');
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        console.error('❌ MongoDB connection error:', err);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

export default connectDB;
