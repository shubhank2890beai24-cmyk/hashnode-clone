const router = require('express').Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
const protect = require('../middleware/authMiddleware');
router.get('/me', protect, (req, res) => res.json(req.user));
module.exports = router;