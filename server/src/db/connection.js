import mongoose from 'mongoose';
import { config } from '../config/env.js';

/**
 * MongoDB is optional. Without MONGODB_URI, contact messages are still
 * delivered by email; they just are not stored.
 * Connections are reused across warm serverless invocations.
 */
let connecting = null;

export function isDatabaseConfigured() {
  return Boolean(config.mongodbUri);
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

export async function ensureDatabase() {
  if (!isDatabaseConfigured()) return false;
  if (isDatabaseReady()) return true;

  if (!connecting) {
    connecting = mongoose
      .connect(config.mongodbUri, { serverSelectionTimeoutMS: 5000 })
      .then(() => true)
      .catch((error) => {
        console.error('[db] MongoDB connection failed:', error.message);
        connecting = null;
        return false;
      });
  }
  return connecting;
}
