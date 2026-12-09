import "dotenv/config";
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import express from "express";
import connectDB from "./db/index.js";
import { app } from "./app.js";

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running at port: ${process.env.PORT}`);
    }); // now our app will start learning till now only mongodb was connect
    app.on("error", (error)=>{
        console.log("ERROR", error);
        throw error
    })
  })
  .catch((err) => {
    console.log("MONGO DB connection failed ≥0≤", err);
  });

// index.js
// require('dotenv').config() learn more about import rather then rquire
// or import 'dotenv/config' // for esm

/*
this is the first appooch for connecting db like we write all the code here but now we'll pull file in db/index.js
const app = express()(async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        
        app.on("error", (error) => {
            console.log("ERRR: ", error);
            throw error;
        });
        app.listen(process.env.PORT,()=>{
            console.log(`App is listening on port ${process.env.PORT}`);
            
        })
    } catch (error) {
        console.error("ERROR: ", error);
        throw error;
    }
});

*/
