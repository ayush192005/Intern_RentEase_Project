const express = require('express');
const router = express.Router();
const { addProperty } = require('../controllers/propertyController');
const Property = require('../models/Property');
const jwt = require('jsonwebtoken');

// Simple Auth Middleware inline for safety
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ msg: "No token provided" });
    
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // attaches user id and role
        next();
    } catch (err) {
        res.status(403).json({ msg: "Invalid token" });
    }
};

// POST route with protection
router.post('/add', verifyToken, addProperty);

// GET route (already working)
router.get('/', async (req, res) => {
    try {
        const properties = await Property.find({});
        res.json(properties);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;