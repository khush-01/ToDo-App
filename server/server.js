require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./database');

connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.get(['/', '/api/health'], (_, res) => {
  res.send('API is up and running!');
});

// Routes
app.use('/api/tasks', require('./routes/tasks'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});