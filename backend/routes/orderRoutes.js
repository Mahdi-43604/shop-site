import { Router } from "express";
import authMiddlware from "../middlware/authMiddlware.js";
import adminMiddlware from "../middlware/adminMiddlware.js";
import OrderModel from "../models/Order.js";
import Products from "../models/Products.js";


const router = Router()

router.post("/", authMiddlware, async (req, res) => {
    try {
        const { items } = req.body

        if (!items || items.length === 0) return res.status(400).json({ message: "Cart is empty" })

        //اطلاغات کامل محصولات داخل سبد خرید
        const products = await Products.find({
            id: { $in: items.map(item => item.id) }
        })
        if (products.length !== items.length) return res.status(404).json({ message: "Some products were not found" })
        if (items.some(item => !Number.isInteger(item.count) || item.count <= 0)) return res.status(400).json({ message: "Invalid product count" })
        const orderItems = items.map(item => {
            const product = products.find(product => product.id === item.id)
            return {
                productId: product.id,
                productName: product.productName,
                productImg: product.productImage,
                price: product.price,
                count: item.count
            }
        })

        const totalPrice = orderItems.reduce((total, item) => {
            return total + (item.price * item.count)
        }, 0)

        const newOrder = await OrderModel.create({
            user: req.user._id,
            items: orderItems,
            totalPrice,
            phone: req.user.phone,
            address: req.user.address
        })
        res.status(201).json(newOrder)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})


router.get("/my-orders", authMiddlware, async (req, res) => {
    try {
        const orders = await OrderModel.find({ user: req.user._id })
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}
)

router.get("/", authMiddlware, adminMiddlware, async (req, res) => {
    try {
        const allOrders = await OrderModel.find()
        res.status(200).json(allOrders)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.put("/:id", authMiddlware, adminMiddlware, async (req, res) => {
    try {
        const order =await OrderModel.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        )
        if (!order) return res.status(404).json({ message: "Order not found" })
        const orders = await OrderModel.find()
            res.status(200).json(orders)
        } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
export default router