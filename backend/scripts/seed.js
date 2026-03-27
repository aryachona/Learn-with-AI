const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

dotenv.config({ path: './.env' });

const seedData = async () => {
    try {
        const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/eduspark';
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing users
        await User.deleteMany({});
        console.log('Cleared existing users.');

        // Create a test user
        const testUser = new User({
            name: 'Test Student',
            email: 'test@example.com',
            password: 'password123',
            role: 'student',
            streak: 5,
            skills: {
                'Frontend': 80,
                'Backend': 65,
                'AI': 40
            }
        });

        await testUser.save();
        console.log('Test user created: test@example.com / password123');

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding database:', err.message);
        process.exit(1);
    }
};

seedData();
