const express = require('express');
const c = require('../controllers/postController');
const auth = require('../middleware/authMiddleware');
const protect = auth.protect || auth;
const router = express.Router();

router.get('/', c.getPosts);
router.post('/', protect, c.createPost);
router.get('/mine', protect, c.getMyPosts); // must stay above /:slug
router.get('/:slug', c.getPostBySlug);
router.put('/:id', protect, c.updatePost);
router.delete('/:id', protect, c.deletePost);

module.exports = router;