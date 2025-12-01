import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // if (!process.env.MONGO_URI) {
    //   throw new Error("MONGO_URI is not defined in environment variables");
    // }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDb Connected Successfully!");
  } catch (error) {
    console.log("Error Connecting to DB", error);
    process.exit(1); //Exit with failure
  }
};
