import mongoose, { mongo, Schema } from "mongoose";
import jwt from "jsonwebtoken"; // read more about it on notes or jwt.io
import bcrypt from "bcrypt";
const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true, // for searching ture, or for searching on a element but remember it's expensive or eats up the performance
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullname: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    avatar: {
      type: String, // cloudinary url or you want
      required: true,
    },
    coverImage: {
      type: String, // cloudinary url
    },
    watchHistory: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],
    password: {
      type: String,
      required: [true, "Password is required"], // custome error message
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true }
);

// using pre hook for bcrypt and  jwt for password
// using async bc it's take some cpu power since we're passing it to jwt alogright's so it takes some time
// using function bc arrow function don't have context of this and we've to manuplate our password in userschema so that we can convert it in the hash
// we read ealier about req reject next and error
userSchema.pre("save", async function (next) {
  // since we're using pre so  we don't want to change password everytime that's why we're using if and we get isModified in pre
  if (!this.isModified("password")) return;
  // next()
  this.password = await bcrypt.hash(this.password, 10);
  //   next()
});

userSchema.methods.isPasswordCorrect = async function (password) {
  /* making custome method to compare a password by using bcrypt and it's compare method. so  password is currect password and this.password is hashed password */
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.genrateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      username: this.username,
      fullName: this.fullName,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );
};
userSchema.methods.genrateRefreshToken = function () {
  return (
    jwt.sign(
      {
        _id: this._id,
      },
      process.env.REFRESH_TOKEN_SECRET
    ),
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    }
  );
};
export const User = mongoose.model("User", userSchema);
