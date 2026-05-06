// Assignment 3(b) - Node.js + Express.js + MongoDB CRUD API
// server.js

const express    = require('express');
const mongoose   = require('mongoose');
const bodyParser = require('body-parser');
const cors       = require('cors');

const app  = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// ─── MongoDB Connection ───────────────────────────────────────
mongoose.connect('mongodb://localhost:27017/wadUserDB', {
  useNewUrlParser:    true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected Successfully!'))
.catch(err => console.log('MongoDB Error:', err));

// ─── User Schema & Model ──────────────────────────────────────
const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  mobile:   { type: String, required: true },
  branch:   { type: String, required: true },
  password: { type: String, required: true }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// ─── ROUTES / API ENDPOINTS ───────────────────────────────────

// 1. CREATE - POST /api/users
// Registers a new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, mobile, branch, password } = req.body;

    // Check if user already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered!' });
    }

    const newUser = new User({ name, email, mobile, branch, password });
    const saved   = await newUser.save();
    res.status(201).json({ message: 'User created successfully!', user: saved });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 2. READ ALL - GET /api/users
// Returns all registered users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select('-password'); // exclude password
    res.status(200).json({ message: 'Users fetched successfully!', users });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 3. READ ONE - GET /api/users/:id
// Returns a single user by ID
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found!' });
    }
    res.status(200).json({ message: 'User fetched!', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 4. UPDATE - PUT /api/users/:id
// Updates user details by ID
app.put('/api/users/:id', async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) {
      return res.status(404).json({ message: 'User not found!' });
    }
    res.status(200).json({ message: 'User updated successfully!', user: updated });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 5. DELETE - DELETE /api/users/:id
// Deletes a user by ID
app.delete('/api/users/:id', async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'User not found!' });
    }
    res.status(200).json({ message: 'User deleted successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('WAD Assignment 3(b) - CRUD API is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
