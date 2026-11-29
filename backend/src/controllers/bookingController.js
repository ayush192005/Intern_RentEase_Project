const Booking = require('../models/Booking');

// 1. Export createBooking
exports.createBooking = async (req, res) => {
    try {
        const { propertyId, selectedTenure, deliveryDate, deliveryAddress } = req.body;

        const booking = new Booking({
            property: propertyId,
            tenant: req.user.id,
            selectedTenure: selectedTenure || 6,
            deliveryDate: deliveryDate || new Date(),
            deliveryAddress: deliveryAddress || "Not Provided"
        });

        await booking.save();
        res.status(201).json({ msg: "Rental created successfully", booking });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. Export getUserBookings
exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ tenant: req.user.id }).populate('property');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};