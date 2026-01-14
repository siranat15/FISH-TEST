const express = require('express');
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const Fish = require('../models/Fish');
const router = express.Router();

// Multer config for fish image
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, `fish-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage });

// Get all fishes
router.get('/', async (req, res) => {
    try {
        const fishes = await Fish.find().sort({ createdAt: -1 });
        res.json(fishes);
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Search fishes
router.get('/search', async (req, res) => {
    try {
        const { q } = req.query;
        const fishes = await Fish.find({
            $or: [
                { name: { $regex: q, $options: 'i' } },
                { category: { $regex: q, $options: 'i' } }
            ]
        });
        res.json(fishes);
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Get single fish
router.get('/:id', async (req, res) => {
    try {
        const fish = await Fish.findById(req.params.id);
        if (!fish) return res.status(404).json({ message: 'ไม่พบปลา' });
        res.json(fish);
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Create fish (requires auth)
router.post('/', auth, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, stock, category, imageUrl } = req.body;

        // Determine image: uploaded file takes priority, then URL, then empty
        let image = '';
        if (req.file) {
            image = `/uploads/${req.file.filename}`;
        } else if (imageUrl) {
            image = imageUrl;
        }

        const fish = new Fish({
            name,
            description,
            price: Number(price),
            stock: Number(stock),
            category,
            image
        });
        await fish.save();
        res.status(201).json({ message: 'เพิ่มปลาสำเร็จ', fish });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Update fish (requires auth)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, stock, category } = req.body;
        const updateData = { name, description, price: Number(price), stock: Number(stock), category };
        if (req.file) updateData.image = `/uploads/${req.file.filename}`;

        const fish = await Fish.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!fish) return res.status(404).json({ message: 'ไม่พบปลา' });
        res.json({ message: 'อัพเดทปลาสำเร็จ', fish });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Delete fish (requires auth)
router.delete('/:id', auth, async (req, res) => {
    try {
        const fish = await Fish.findByIdAndDelete(req.params.id);
        if (!fish) return res.status(404).json({ message: 'ไม่พบปลา' });
        res.json({ message: 'ลบปลาสำเร็จ' });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

module.exports = router;
