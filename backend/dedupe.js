// backend/dedupe.js - removes repeated items (same title + category), keeps the oldest copy.
// Bookings made on a removed copy are moved to the kept copy, so nothing breaks.
//   node dedupe.js           -> preview only (nothing is deleted)
//   node dedupe.js --apply   -> actually remove the duplicates
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Property = require('./src/models/Property');
const Booking = require('./src/models/Booking');

dotenv.config();
const APPLY = process.argv.includes('--apply');

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const all = await Property.find().sort({ createdAt: 1, _id: 1 });
    const keepers = new Map();
    const dupes = [];

    for (const p of all) {
      const key = `${(p.title || '').trim().toLowerCase()}|${(p.category || '').trim().toLowerCase()}`;
      if (!keepers.has(key)) keepers.set(key, p);
      else dupes.push({ dup: p, keep: keepers.get(key) });
    }

    if (dupes.length === 0) {
      console.log('✅ No repeated items found.');
      return process.exit(0);
    }

    console.log(`${APPLY ? 'Removing' : 'Would remove'} ${dupes.length} repeated item(s):`);
    for (const { dup, keep } of dupes) {
      console.log(` - ${dup.title} (${dup.location}) -> keeping the copy from ${keep.location}`);
      if (APPLY) {
        await Booking.updateMany({ property: dup._id }, { property: keep._id });
        await Property.deleteOne({ _id: dup._id });
      }
    }

    console.log(APPLY ? '✅ Done. Refresh the website.' : 'Preview only. Run "node dedupe.js --apply" to remove them.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

run();