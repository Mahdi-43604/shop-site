import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        match: /^(?=.*[a-zA-Z@])[a-zA-Z0-9@._-]+$/,
        minlength: 4,
    },
    password: {
        type: String,
        required: true,
        minlength: 4,
    },
    address: {
        type: String,
        required: true,
        minlength: 4,
    },
    phone: {
        type: String,
        required: true,
        match: /^09\d{9}$/,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
});

const userModel = mongoose.model("User", userSchema)

export default userModel;