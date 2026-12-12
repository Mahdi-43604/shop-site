import jwt from "jsonwebtoken";
import userModel from "../models/User.js";

const authMiddlware =async (req, res ,next)=>{
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({message:"No token provided"})
    try {
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById(decode.id)
        if(!user) return res.status(401).json({ message: "User not found"})
        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({message: "Invalid token"})
    }

}
export default authMiddlware