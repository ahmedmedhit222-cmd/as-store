const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user._id }, 'AS_SECRET_KEY', { expiresIn: '1d' });
        res.json({ token, username: user.username });
    } else {
        res.status(401).json({ message: "خطأ في اسم المستخدم أو كلمة المرور" });
    }
});

module.exports = router;