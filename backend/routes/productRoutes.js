import { Router } from "express";
import Product from "../models/Products.js";
import adminMiddlware from "../middlware/adminMiddlware.js";
import authMiddlware from "../middlware/authMiddlware.js";

const router = Router()

router.get("/", async (req,res)=>{
    try {
        const result =await Product.find()
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

router.get("/:id", async (req,res)=>{
    try {
        const result =await Product.findOne({id : Number(req.params.id)})
        if (!result) return res.status(404).json({message : "product not found"}) 
            res.status(200).json(result)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

router.post("/", authMiddlware, adminMiddlware , async (req , res)=>{
    try {
        const newProduct =await Product.create(req.body)
        res.status(201).json(newProduct)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

router.delete("/:id", authMiddlware, adminMiddlware, async (req,res)=>{
    try {
        const result =await Product.findOneAndDelete({ id: Number(req.params.id)})
        if (!result) 
            return res.status(404).json({message: "Product not found"})
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

router.put("/:id", authMiddlware, adminMiddlware, async (req,res)=>{
    try {
        const result =await Product.findOneAndUpdate({ id: Number(req.params.id)}, req.body,{ new: true, runValidators: true })
        if (!result) 
            return res.status(404).json({message: "Product not found"})
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

export default router