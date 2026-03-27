const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/eduspark';
    console.log(`Connecting to ${mongoUri}...`);
    
    await mongoose.connect(mongoUri);
    console.log('MongoDB Connected.');

    // Create Test User if not exists
    const email = 'test@example.com';
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      const hashedPassword = await bcrypt.hash('password123', 12);
      await User.create({
        name: 'Test Student',
        email,
        password: hashedPassword,
        skills: ['JavaScript', 'React', 'Node.js'],
        points: 1250,
        level: 5
      });
      console.log('✅ Created test user: test@example.com / password123');
    } else {
      console.log('ℹ️ Test user already exists.');
    }

    console.log('✨ Database setup/sync complete.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error during setup:', err);
    process.exit(1);
  }
};

seedData();
