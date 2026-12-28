import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;
let expectedDbPort = null;
let expectedDbName = null;

export const setupTestDatabase = async () => {
  process.env.NODE_ENV = 'test';
  mongoServer = await MongoMemoryServer.create({
    // The local client only needs TCP, including in sandboxes without Unix sockets.
    instance: { args: process.platform === 'linux' ? ['--nounixsocket'] : [] },
  });
  const uri = mongoServer.getUri();
  const parsedUrl = new URL(uri);

  expectedDbPort = Number(parsedUrl.port);
  expectedDbName = parsedUrl.pathname.replace(/^\//, '') || 'test';

  await mongoose.connect(uri);
};

export const clearTestDatabase = async () => {
  const isExactTestDb =
    process.env.NODE_ENV === 'test' &&
    Boolean(mongoServer) &&
    mongoose.connection.port === expectedDbPort &&
    mongoose.connection.name === expectedDbName;

  if (!isExactTestDb) {
    throw new Error('Refusing to clear database: active connection is not the harness test DB.');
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
  mongoServer = null;
  expectedDbPort = null;
  expectedDbName = null;
};
