const Property = require('../models/Property');

exports.addProperty = async (req, res) => {
    try {
        const { title, description, price, securityDeposit, category, location, image } = req.body;

        const property = new Property({
            title,
            description,
            price,
            securityDeposit: securityDeposit || 0,
            category: category || 'furniture',
            location,
            image,
            owner: req.user.id // Linked to logged-in user
        });

        await property.save();
        res.status(201).json({ msg: "Product listed successfully", property });
    } catch (err) {
        console.error("Error adding product:", err.message);
        res.status(500).json({ error: err.message });
    }
};