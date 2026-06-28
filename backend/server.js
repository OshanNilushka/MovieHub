const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes Connection
app.use('/api/movies', require('./routes/movieRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/comments', require('./routes/commentRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// Admin Seeder Logic
const seedAdminUser = async () => {
    try {
        const adminEmail = 'admin@moviehub.com';
        const adminExists = await User.findOne({ email: adminEmail });
        
        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('AdminPassword2026!', salt);
            
            const adminUser = new User({
                username: 'Admin',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });
            await adminUser.save();
            console.log('Default Admin User Seeded Successfully! 👑 (Email: admin@moviehub.com, Password: AdminPassword2026!)');
        } else {
            console.log('Admin user exists. Verifying status...');
            if (adminExists.role !== 'admin') {
                adminExists.role = 'admin';
                await adminExists.save();
                console.log('Role corrected to admin. 👑');
            }
        }
    } catch (err) {
        console.error('Error seeding admin user: ❌', err);
    }
};

// Test Route
app.get('/', (req, res) => {
    res.send('MovieHub API is running successfully! 🚀');
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('MongoDB Connected Successfully! ✅');
        await seedAdminUser();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT} 🚀`);
        });
    })
    .catch((err) => {
        console.log('Database Connection Error: ❌', err);
    });