import mongoose from "mongoose";

export const connectToAtlas = async (connectionString) => {
  if (!connectionString) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env and add your Atlas connection string.");
  }

  await mongoose.connect(connectionString);
  console.log(`Connected to MongoDB Atlas database "${mongoose.connection.name}"`);
};
