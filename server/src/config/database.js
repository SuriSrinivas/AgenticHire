import mongoose from "mongoose";
import { setDbConnected } from "../services/devMemoryStore.js";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI is not set; server will run without a database connection.");
    return null;
  }

  mongoose.set("strictQuery", true);
  try {
    const connection = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    setDbConnected(true);
    return connection;
  } catch (error) {
    setDbConnected(false);
    if (process.env.ALLOW_DBLESS_BOOT === "true") {
      console.warn(`Database connection failed; continuing because ALLOW_DBLESS_BOOT=true. Reason: ${error.message}`);
      return null;
    }
    throw error;
  }
}
