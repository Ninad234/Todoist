// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// // Helper: sign a JWT for the given user id
// const signToken = (id) =>
//   jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

// // POST /api/auth/register
// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ message: 'Please provide name, email and password' });
//     }
//     if (password.length < 6) {
//       return res.status(400).json({ message: 'Password must be at least 6 characters' });
//     }

//     // Reject duplicate emails before hitting the unique index
//     const existing = await User.findOne({ email: email.toLowerCase() });
//     if (existing) {
//       return res.status(409).json({ message: 'Email already registered' });
//     }

//     // Hash the password before saving — never store plain text
//     const hashed = await bcrypt.hash(password, 10);
//     const user = await User.create({ name, email, password: hashed });

//     res.status(201).json({
//       token: signToken(user._id.toString()),
//       user: { id: user._id, name: user.name, email: user.email },
//     });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error during registration' });
//   }
// };

// // POST /api/auth/login
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ message: 'Please provide email and password' });
//     }

//     const user = await User.findOne({ email: email.toLowerCase() });
//     // Same generic message for "no user" and "wrong password" (no user enumeration)
//     if (!user || !(await bcrypt.compare(password, user.password))) {
//       return res.status(401).json({ message: 'Invalid email or password' });
//     }

//     res.json({
//       token: signToken(user._id.toString()),
//       user: { id: user._id, name: user.name, email: user.email },
//     });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error during login' });
//   }
// };

// // GET /api/auth/profile (protected)
// exports.getProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select('-password');
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.json({ user });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error fetching profile' });
//   }
// };

// // PUT /api/auth/profile (protected) — update name and/or email
// exports.updateProfile = async (req, res) => {
//   try {
//     const { name, email } = req.body;

//     if (!name || !email) {
//       return res.status(400).json({ message: 'Name and email are required' });
//     }

//     // Make sure the new email is not taken by another user
//     const taken = await User.findOne({ email: email.toLowerCase(), _id: { $ne: req.user.id } });
//     if (taken) return res.status(409).json({ message: 'Email already in use' });

//     const user = await User.findByIdAndUpdate(
//       req.user.id,
//       { name, email: email.toLowerCase() },
//       { new: true, runValidators: true }
//     ).select('-password');

//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.json({ user });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error updating profile' });
//   }
// };

// // PUT /api/auth/password (protected) — verify old password before setting a new one
// exports.changePassword = async (req, res) => {
//   try {
//     const { currentPassword, newPassword } = req.body;

//     if (!currentPassword || !newPassword) {
//       return res.status(400).json({ message: 'Current and new password are required' });
//     }
//     if (newPassword.length < 6) {
//       return res.status(400).json({ message: 'New password must be at least 6 characters' });
//     }

//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     // Verify the current password matches before allowing the change
//     const matches = await bcrypt.compare(currentPassword, user.password);
//     if (!matches) {
//       return res.status(401).json({ message: 'Current password is incorrect' });
//     }

//     user.password = await bcrypt.hash(newPassword, 10);
//     await user.save(); // pre-save hashing happens above; save persists the new hash

//     res.json({ message: 'Password updated successfully' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error changing password' });
//   }
// };
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper: sign a JWT for the given user id
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

// Helper: keep user object shape consistent across all endpoints
const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide name, email and password' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Reject duplicate emails before hitting the unique index
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // Hash the password before saving — never store plain text
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    res.status(201).json({
      token: signToken(user._id.toString()),
      user: formatUser(user),
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    // Same generic message for "no user" and "wrong password" (no user enumeration)
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      token: signToken(user._id.toString()),
      user: formatUser(user),
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error during login' });
  }
};

// GET /api/auth/profile (protected)
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: formatUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

// PUT /api/auth/profile (protected) — update name and/or email
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // Make sure the new email is not taken by another user
    const taken = await User.findOne({ email: email.toLowerCase(), _id: { $ne: req.user.id } });
    if (taken) return res.status(409).json({ message: 'Email already in use' });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email: email.toLowerCase() },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: formatUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

// PUT /api/auth/password (protected) — verify old password before setting a new one
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Verify the current password matches before allowing the change
    const matches = await bcrypt.compare(currentPassword, user.password);
    if (!matches) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error changing password' });
  }
};
