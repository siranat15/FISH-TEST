const express = require('express');
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// Multer config for profile image
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, `profile-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage });

// Get profile
router.get('/profile', auth, async (req, res) => {
    res.json(req.user);
});

// Update profile
router.put('/profile', auth, async (req, res) => {
    try {
        const { username, email } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { username, email },
            { new: true }
        ).select('-password');
        res.json({ message: 'อัพเดทโปรไฟล์สำเร็จ', user });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

// Upload profile image
router.put('/profile/image', auth, upload.single('image'), async (req, res) => {
    try {
        const imageUrl = `/uploads/${req.file.filename}`;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { profileImage: imageUrl },
            { new: true }
        ).select('-password');
        res.json({ message: 'อัพโหลดรูปสำเร็จ', user });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});
// Upload profile image via URL
router.put('/profile/image-url', auth, async (req, res) => {
    try {
        const { imageUrl } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { profileImage: imageUrl },
            { new: true }
        ).select('-password');
        res.json({ message: 'อัพโหลดรูปสำเร็จ', user });
    } catch (error) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
    }
});

module.exports = router;
