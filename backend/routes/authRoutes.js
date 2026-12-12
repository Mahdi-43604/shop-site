import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/User.js";
import authMiddlware from "../middlware/authMiddlware.js";
import adminMiddlware from "../middlware/adminMiddlware.js";

const router = Router()

router.post("/register", async(req,res)=>{
    try {
        const {username , password, address, phone } =  req.body
        const existingUser = await userModel.findOne({username})
        if (existingUser) 
            return res.status(409).json({message:"User alredy exist"})
        const hashedPassword = await bcrypt.hash(password,10)
        const newUser =await userModel.create({username, password: hashedPassword, phone, address})
        res.status(201).json({message: "User created successfuly"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})


router.post("/login", async(req,res)=>{
    try {
        const {username, password} = req.body
        const user = await userModel.findOne({username})
        if (!user || !(await bcrypt.compare( password, user.password ))) 
            return res.status(401).json({message:"Invalid username or password"})
        const token = jwt.sign({ id : user._id, role: user.role},process.env.JWT_SECRET, {expiresIn: "1d"})
        res.status(200).json({
            message: "login successful",
            token,
            user: { username:user.username, role: user.role }
        })
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

//قسمت ویرایش ادمین

router.put("/make-admin", authMiddlware, adminMiddlware, async (req, res) => {
    try {
        const username = req.body.username
        const user = await userModel.findOneAndUpdate(
            { username: username, role: "user" },
            { role: "admin" },
            { new: true }
        )
        if (!user)
            return res.status(404).json({ message: "User not found" })
        res.status(200).json({ message: "User is now admin" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

})
router.put("/remove-admin", authMiddlware, adminMiddlware, async (req, res) => {
    try {
        const username = req.body.username
        const user = await userModel.findOneAndUpdate(
            { username: username, role: "admin" },
            { role: "user" },
            { new: true }
        )
        if (!user)
            return res.status(404).json({ message: "Admin not found" })
        res.status(200).json({ message: "Admin is now user" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

})

router.get("/admins", authMiddlware, adminMiddlware, async (req, res) => {
    try {
        const admins = await userModel.find({role: "admin"})
        if (admins.length === 0)
            return res.status(404).json({ message: "Admin not found" })
        res.status(200).json(admins)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

})
export default router