const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// مسار لإضافة منتج جديد (POST)
router.post('/add', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// مسار لجلب جميع المنتجات (GET)
router.get('/all', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// مسار جلب الإحصائيات (Stats)
router.get('/stats', async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments(); // عدد المنتجات
        const products = await Product.find();
        const totalStockValue = products.reduce((acc, curr) => acc + (curr.price * (curr.stock || 0)), 0); // إجمالي قيمة المخزون

        res.json({
            totalProducts,
            totalStockValue,
            activeProducts: products.filter(p => p.status === 'active').length
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// مسار حذف منتج
router.delete('/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ msg: 'تم حذف المنتج بنجاح' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// 1. مسار حذف منتج (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'تم حذف المنتج بنجاح' });
    } catch (err) {
        res.status(500).json({ message: "خطأ في عملية الحذف" });
    }
});

// 2. مسار تعديل منتج (PUT)
router.put('/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: "خطأ في تحديث البيانات" });
    }
});
module.exports = router;