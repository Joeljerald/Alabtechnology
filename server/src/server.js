import mongoose from 'mongoose';
import app from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

const useInMemoryDb = process.argv.includes('--memory') && !env.isProduction;

const startServer = async () => {
  try {
    let mongod;
    let mongoUri = env.mongoUri;

    if (useInMemoryDb) {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      mongod = await MongoMemoryServer.create({
        // The local client only needs TCP, including in sandboxes without Unix sockets.
        instance: { args: process.platform === 'linux' ? ['--nounixsocket'] : [] },
      });
      mongoUri = mongod.getUri();
      console.log('Started temporary in-memory MongoDB for local development');
    }

    await connectDatabase(mongoUri);
    console.log('Connected to MongoDB');

    const server = app.listen(env.port, () => {
      console.log(`TaskVector server running on port ${env.port}`);
    });

    const shutdown = () => {
      if (!server.listening) return;
      server.close(async () => {
        try {
          await mongoose.disconnect();
          await mongod?.stop();
        } catch (error) {
          console.error('Database shutdown failed:', error.message);
          process.exitCode = 1;
        }
      });
    };

    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
