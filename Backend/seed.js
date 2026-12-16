require('dotenv').config();
const connectDB = require('./config/db');
const Property    = require('./models/Property');
const Testimonial = require('./models/Testimonial');
const GalleryItem = require('./models/GalleryItem');
const Admin       = require('./models/Admin');

const clearDatabase = async () => {
  try {
    const conn = await connectDB();
    if (!conn) {
      console.error('❌ Cannot connect to database. Check Atlas IP whitelist.');
      process.exit(1);
    }
    console.log('🧹 Purging all seed and mock data from database...');

    // Delete all seed data from collections
    const pResult = await Property.deleteMany({});
    const tResult = await Testimonial.deleteMany({});
    const gResult = await GalleryItem.deleteMany({});

    console.log(`🗑️ Deleted ${pResult.deletedCount} properties.`);
    console.log(`🗑️ Deleted ${tResult.deletedCount} testimonials.`);
    console.log(`🗑️ Deleted ${gResult.deletedCount} gallery items.`);

    // Keep admin account so you can log into the admin panel
    const existing = await Admin.findOne({ email: 'nvelite1999@gmail.com' });
    if (!existing) {
      await Admin.create({
        name: 'NV Elite Admin',
        email: 'nvelite1999@gmail.com',
        password: 'admin@123',
        role: 'admin',
      });
      console.log('✅ Default admin preserved → nvelite1999@gmail.com / admin@123');
    } else {
      console.log('✅ Admin account preserved → nvelite1999@gmail.com');
    }

    console.log('\n✨ Database is 100% clean! Now ONLY data created in the Admin Panel will be fetched.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error clearing database:', err);
    process.exit(1);
  }
};

clearDatabase();
