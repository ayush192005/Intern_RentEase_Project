// backend/seedMore.js  (SAFE UPDATE: keeps your existing products, users and bookings)
//  1) removes accidental duplicate seeded items (same title + category, no owner) - never one that has a booking
//  2) adds any catalog item from seedItems.js that is not already in the database
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Property = require('./src/models/Property');
const Booking = require('./src/models/Booking');
const items = require('./seedItems');

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // 1. Remove duplicates (keep the oldest copy of each)
    const seeded = await Property.find({ owner: { $exists: false } }).sort({ createdAt: 1 });
    const seen = new Set();
    let removed = 0;
    for (const p of seeded) {
      const key = `${p.title}|${p.category}`.toLowerCase();
      if (!seen.has(key)) { seen.add(key); continue; }
      const hasBooking = await Booking.exists({ property: p._id });
      if (!hasBooking) { await Property.deleteOne({ _id: p._id }); removed++; }
    }

    // 2. Add missing items
    let added = 0;
    for (const item of items) {
      const exists = await Property.exists({ title: item.title });
      if (!exists) { await Property.create(item); added++; }
    }

    console.log(`✅ Done: removed ${removed} duplicate item(s), added ${added} new item(s).`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
};

run();
