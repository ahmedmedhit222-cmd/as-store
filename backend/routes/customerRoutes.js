const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// جلب كل العملاء
router.get('/all', async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// إضافة عميل جديد
router.post('/add', async (req, res) => {
    const customer = new Customer(req.body);
    try {
        const newCustomer = await customer.save();
        res.status(201).json(newCustomer);
    } catch (err) {
        res.status(400).json({ message: "البريد الإلكتروني مسجل مسبقاً" });
    }
});

module.exports = router;