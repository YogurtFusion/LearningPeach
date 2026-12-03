import mongoose, { mongo } from "mongoose";

// const userSchema = new mongoose.Schema({})
const userSchema = new mongoose.Schema(
  {
    //   username:String
    username: {
      type: String,// type is required 
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
      unique: true,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model("User", userSchema); // what should be the name and which should be it based
