import mongoose from 'mongoose';

export const connectDatabase = async (mongoUri) => {
  const connection = await mongoose.connect(mongoUri);
  return connection;
};
