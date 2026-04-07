const jwt = require('jsonwebtoken');
const User = require('../models/User');

const normalizeEmail = (email = '') => email.trim().toLowerCase();
const normalizePassword = (password = '') => password.trim();

const generateToken = (user) =>
  jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '7d'
    }
  );

const register = async (req, res, next) => {
  try {
    const name = req.body?.name?.trim();
    const email = normalizeEmail(req.body?.email);
    const password = normalizePassword(req.body?.password);

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const existingUser = await User.findOne({
      email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
    });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists with this email.' });
    }

    // WARNING: Plain text password storage used ONLY for college project.
    // DO NOT use in production.
    const user = await User.create({
      name,
      email,
      password,
      role: 'user'
    });

    return res.status(201).json({
      message: 'Registration successful.',
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const password = normalizePassword(req.body?.password);

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({
      email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
    });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // WARNING: Plain text password storage used ONLY for college project.
    // DO NOT use in production.
    const storedPassword = typeof user.password === 'string' ? user.password.trim() : '';
    if (storedPassword !== password) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return res.status(200).json({
      message: 'Login successful.',
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login
};
