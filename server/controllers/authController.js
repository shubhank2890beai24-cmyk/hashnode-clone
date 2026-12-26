const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const reply = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(status).json({ token, user: { id: user._id, name: user.name, email: user.email } });
};

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  if (await User.findOne({ email: String(email).toLowerCase().trim() })) {
    return res.status(400).json({ message: 'Email already registered' });
  }
  const hashed = await bcrypt.hash(String(password), 10);
  const user = await User.create({ name, email, password: hashed });
  reply(res, 201, user);
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  reply(res, 200, user);
};