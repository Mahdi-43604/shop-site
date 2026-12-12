import mongoose from "mongoose";

const productSchima = new mongoose.Schema({
    id: {
        type: Number,
        required: true
    },
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    productImage: {
        type: String
    },
    description: {
        type: String
    }
})

const Product = mongoose.model("Product",productSchima)
export default Product