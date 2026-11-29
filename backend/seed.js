// backend/seed.js  (FULL RESET: deletes every product and re-inserts the catalog from seedItems.js)
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Property = require('./src/models/Property');
const items = require('./seedItems');

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Property.deleteMany({});
    await Property.insertMany(items);
    console.log(`✅ SUCCESS: Database seeded with ${items.length} different items (Furniture & Appliances) in INR prices.`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err.message);
    process.exit(1);
  }
};

seed();
