import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    console.log(`\n MongoDB connected!! DB Host: ${connectionInstance.connection.host}`);
    
  } catch (error) {
    console.log("MONGODB connection error Failed", error); // i can customized error for each file 
    process.exit(1); // our currect app is running on some kind in process it's in the node like with exit 1 or exit 0
  }
};

export default connectDB