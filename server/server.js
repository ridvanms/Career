require('dotenv').config();
console.log('MONGO_URI:', process.env.MONGO_URI);//temp
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;

app.get("/", (req,res) => {
    res.send('✅ SwiftReserve Server is Running!');
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));