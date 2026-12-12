import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    status:{
        type: String,
        default: "در انتظار بررسی"
    },
    items: [{
        productId: Number,
        productName: String,
        productImg: String,
        price: Number,
        count: Number
    }],
    totalPrice: {
        type: Number,
        required: true
    }
}, { timestamps: true });

const OrderModel = mongoose.model("Order", orderSchema)

export default OrderModel