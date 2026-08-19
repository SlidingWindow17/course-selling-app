import mongoose from "mongoose";
import "dotenv/config";

const MONGO_URI = process.env.MONGO_URI;

async function dbConnect() {
  try {
    mongoose.connect(MONGO_URI);
    console.log(`DB Connected`);
  } catch (error) {
    console.log(`Error in Connecting DB`);
  }
}

export default dbConnect;
