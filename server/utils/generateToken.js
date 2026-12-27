const jwt = require('jsonwebtoken');

// login token, valid for 7 days
module.exports = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });