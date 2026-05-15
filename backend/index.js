const express = require('express');
const cors = require('cors');
const { initDb } = require('./db');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const organizationRoutes = require('./routes/organizationRoutes');
const flagRoutes = require('./routes/flagRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', organizationRoutes);
app.use('/api', flagRoutes);

const PORT = process.env.PORT || 5000;

// Start server
initDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Backend server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error("Failed to start server due to database error:", err);
});
