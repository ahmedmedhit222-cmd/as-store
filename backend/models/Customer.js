const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, required: true },
    address: String,
    totalOrders: { type: Number, default: 0 } // سيتم تحديثه برمجياً لاحقاً
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);