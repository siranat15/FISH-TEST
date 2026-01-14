const express = require('express');
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Fish = require('../models/Fish');
const router = express.Router();

// Get user orders
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Create order
router.post('/', auth, async (req, res) => {
    try {
        const { items } = req.body;
        let total = 0;
        const orderItems = [];

        // First pass: validate stock availability
        for (const item of items) {
            const fish = await Fish.findById(item.fishId);
            if (!fish) {
                return res.status(400).json({ message: `ไม่พบปลา ID: ${item.fishId}` });
            }
            if (fish.stock < item.quantity) {
                return res.status(400).json({
                    message: `ปลา "${fish.name}" มีในสต๊อกไม่เพียงพอ (เหลือ ${fish.stock} ตัว)`
                });
            }
        }

        // Second pass: create order items and deduct stock
        for (const item of items) {
            const fish = await Fish.findById(item.fishId);

            // Deduct stock
            fish.stock -= item.quantity;
            await fish.save();

            orderItems.push({
                fish: fish._id,
                name: fish.name,
                price: fish.price,
                quantity: item.quantity
            });
            total += fish.price * item.quantity;
        }

        const order = new Order({
            user: req.user._id,
            items: orderItems,
            total
        });
        await order.save();

        res.status(201).json({ message: 'สั่งซื้อสำเร็จ', order });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

module.exports = router;
