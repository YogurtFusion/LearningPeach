import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    addressLine1:{ // one address is required and second one is not 
        type:String,
        required:true
    },
    addressLine2:{
        type:String
    },
    city:{
        type:String,
        required:true
    },
    pincode:{
        type:String,
        required:true,
    },
    specializedIn:[
        {
            type:String
        }
    ]
},{timestamps:true})
export const Hospital = mongoose.model("Hospital",hospitalSchema)