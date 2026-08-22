const express = require("express");

const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE ORDER

router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            items,
            customerName,
            phone,
            address
        } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {

            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    message: `Product not found`
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: `${product.name} is out of stock`
                });
            }

            totalAmount += product.price * item.quantity;

            orderItems.push({
                product: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            });

            product.stock -= item.quantity;

            await product.save();
        }

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            totalAmount,
            customerName,
            phone,
            address
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Order creation failed",
            error: error.message
        });
    }
});


// GET USER ORDERS

router.get("/", authMiddleware, async (req, res) => {
    try {

        const orders = await Order.find({
            user: req.user.id
        })
            .populate("items.product")
            .sort({
                createdAt: -1
            });

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: "Could not load orders"
        });
    }
});

module.exports = router;