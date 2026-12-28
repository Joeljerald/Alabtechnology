import { randomBytes } from 'node:crypto';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: { JWT_SECRET: randomBytes(64).toString('hex') },
    environment: 'node',
    testTimeout: 30000,
    // Allow time for the first MongoDB binary download on a clean machine.
    hookTimeout: 300000,
  },
});
