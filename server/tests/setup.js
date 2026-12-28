import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;

export const setupTestDatabase = async () => {
  process.env.NODE_ENV = 'test';
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();

  if (!uri.startsWith('mongodb://127.0.0.1:')) {
    throw new Error('Refusing to run automated tests against a non-local test database.');
  }

  await mongoose.connect(uri);
};

export const clearTestDatabase = async () => {
  if (process.env.NODE_ENV !== 'test' || mongoose.connection.host !== '127.0.0.1') {
    throw new Error('Refusing to clear a non-test database.');
  }

  const { collections } = mongoose.connection;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
};

export const teardownTestDatabase = async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
};
