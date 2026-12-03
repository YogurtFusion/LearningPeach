import mongoose, { mongo } from "mongoose";

// mini models: it's for defining how much orders items we're buying it will not export or use it's help us to make a strcutre of orderItems

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderPrice: {
      type: Number,
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    orderItems: {
      type: [orderItemSchema], // be we had to write #1.product id and #2.quantity but we can also write like objects like we did in todos.model.js also it's cleaner way to write and with better
      //     type:[
      //         {
      //             productId:{},
      //             quantity:{},}
      //     ]
    },
    address: {
      type: String,
      required: true,
    },
    status:{
        type:String,
        enum:["PENDING","CANCELLED","DELIVERED"],
        default:"PENDING",
    },
  },
  { timestamps: true },
);

export const Order = mongoose.model("Order", orderSchema);
