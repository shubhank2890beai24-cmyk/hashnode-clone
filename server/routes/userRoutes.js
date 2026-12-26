const express = require('express');
const { getProfile, updateProfile } = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();
const protect = auth.protect || auth;

router.put('/me', protect, updateProfile);
router.get('/:id', getProfile);

module.exports = router;