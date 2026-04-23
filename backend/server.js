const express = require('express');
const cors = require('cors');
require('dotenv').config();


const connectDB = require('./config/db');

const userRoutes = require("./routes/userRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.use( "/" , userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'OTP Backend is running!' });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

