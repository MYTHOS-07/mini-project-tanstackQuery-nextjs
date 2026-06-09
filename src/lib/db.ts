import mongoose from "mongoose";

const MONGO_URL = process.env.Database_url;

if (!MONGO_URL) {
  throw new Error("❌ Missing Database_url in environment variables");
}

let isConnected = false; 

export const connectDB = async () => {
  if (isConnected) {
    return;
  }

  try {
    await mongoose.connect(MONGO_URL);
    isConnected = true;
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    throw error;
  }
};
