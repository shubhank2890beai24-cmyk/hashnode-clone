const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');

exports.getProfile = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: 'User not found' });
  }

  
  const user = await User.findById(id).select('name bio avatarUrl');
  if (!user) return res.status(404).json({ message: 'User not found' });

  const posts = await Post.find({ author: id, status: 'published' })
  .sort('-createdAt')
  .populate('author', 'name')
  .populate('tags', 'name slug');
};

exports.updateProfile = async (req, res) => {
  const { name, bio, avatarUrl } = req.body || {};
  const user = await User.findById(req.user._id || req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (name !== undefined) user.name = name;
  if (bio !== undefined) user.bio = bio;
  if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;

  try {
    await user.save();
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }

  res.json({ name: user.name, bio: user.bio, avatarUrl: user.avatarUrl });
};