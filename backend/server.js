
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import productRouter from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

//routes
app.use("/products", productRouter)
app.use("/auth", authRoutes)
app.use("/orders",orderRoutes)


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected!");
        app.listen(5000, () => {
            console.log("Server is running on port 5000")
        })
    }).catch((err) => {
        console.log("Database Error:", err);
    }
    )