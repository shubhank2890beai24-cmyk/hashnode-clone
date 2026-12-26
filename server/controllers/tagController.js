const Tag = require('../models/Tag');
const Post = require('../models/Post');

exports.getTags = async (req, res) => {
  const tags = await Tag.find().sort('name');
  const result = [];

  for (const tag of tags) {
    const count = await Post.countDocuments({ tags: tag._id, status: 'published' });
    result.push({ name: tag.name, slug: tag.slug, count });
  }

  res.json(result);
};

exports.getTagPosts = async (req, res) => {
  const tag = await Tag.findOne({ slug: req.params.slug });
  if (!tag) return res.status(404).json({ message: 'Tag not found' });

  const posts = await Post.find({ tags: tag._id, status: 'published' })
    .sort('-createdAt')
    .populate('author', 'name avatarUrl')
    .populate('tags', 'name slug');

  res.json(posts);
};