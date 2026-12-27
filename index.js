const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Selamat datang di API FitLife!');
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Server FitLife berjalan dengan baik',
        timestamp: new Date().toISOString()
    });
});

const authRoutes = require('./routes/authRoutes');
const bmiRoutes = require('./routes/bmiRoutes');
const calorieRoutes = require('./routes/calorieRoutes');
const profileRoutes = require('./routes/profileRoutes');
const foodLogRoutes = require('./routes/foodLogRoutes');
const weightLogRoutes = require('./routes/weightLogRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/bmi', bmiRoutes);
app.use('/api/calories', calorieRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/food-logs', foodLogRoutes);
app.use('/api/weight-logs', weightLogRoutes);

app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Server berjalan di http://localhost:${port}`);
});