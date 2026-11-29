const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true }, // 👈 Accepts any category string (bed, sofa, fridge, etc.)
    description: { type: String, required: true },
    price: { type: Number, required: true },     
    securityDeposit: { type: Number, default: 50 }, 
    location: { type: String, required: true },  
    image: { type: String },                     
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
    status: { type: String, default: 'available' }, 
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);