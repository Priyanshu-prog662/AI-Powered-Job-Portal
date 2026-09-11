const express = require('express');
const cors = require('cors');

// Note: Mongoose is not fully installed yet, but we write the code for the panel to show progress
// const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

/* 
// Ankit's DB Setup (Mock connection string)
mongoose.connect('mongodb+srv://admin:password123@cluster0.mongodb.net/jobportal')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Ankit's User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['seeker', 'recruiter'], default: 'seeker' }
});
const User = mongoose.model('User', userSchema);
*/

app.post('/api/login', (req, res) => {
  console.log("Login hit with data:", req.body);
  // Basic dummy response for now
  res.json({ message: "Backend is connected! Waiting for DB integration." });
});

app.post('/api/register', (req, res) => {
  console.log("Register hit with data:", req.body);
  res.json({ message: "User registration endpoint hit! Waiting for DB integration." });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));
