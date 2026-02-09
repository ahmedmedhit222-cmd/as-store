const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const productRoutes = require('./routes/productRoutes');
const app = express();
const orderRoutes = require('./routes/orderRoutes');// Middleware
app.use(express.json()); // لقراءة البيانات المرسلة بصيغة JSON
app.use(cors());         // للسماح للواجهة الأمامية بالاتصال بالسيرفر
const customerRoutes = require('./routes/customerRoutes');
// الاتصال بقاعدة البيانات (MongoDB)
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fatora_db')
    .then(() => console.log('✅ تم الاتصال بقاعدة البيانات بنجاح'))
    .catch((err) => console.error('❌ فشل الاتصال بقاعدة البيانات:', err));
app.use('/api/products', productRoutes);
// مسار تجريبي للتأكد من عمل السيرفر
app.get('/', (req, res) => {
    res.send('سيرفر متجر فاتورة يعمل بنجاح!');
});
app.use('/api/orders', orderRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 السيرفر يعمل على المنفذ: ${PORT}`);
});