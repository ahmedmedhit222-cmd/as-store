const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// مسار إضافة طلب جديد - تم إلغاء إرسال البريد الإلكتروني لتبسيط العملية
router.post('/add', async (req, res) => {
    try {
        // 1. استقبال بيانات الطلب من العميل
        const order = new Order(req.body);
        
        // 2. حفظ الطلب في قاعدة بيانات متجر 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞
        const newOrder = await order.save();

        // 3. إرسال رد بنجاح العملية ليظهر التنبيه عند العميل
        res.status(201).json({
            message: "✅ تم استلام طلبك بنجاح في 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞",
            order: newOrder
        });
        
        console.log(`🚀 طلب جديد وصل! رقم الطلب: ${newOrder.orderId}`);
        
    } catch (err) {
        // في حال حدوث خطأ (مثلاً مشكلة في الاتصال بقاعدة البيانات)
        res.status(400).json({ message: "❌ فشل في تسجيل الطلب: " + err.message });
    }
});

module.exports = router;