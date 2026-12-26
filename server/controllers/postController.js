const Post = require('../models/Post');
const Tag = require('../models/Tag');

// Send errors as JSON instead of crashing or hanging
const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    const bad = err.name === 'ValidationError' || err.name === 'CastError' || err.code === 11000;
    if (!bad) console.error(err);
    res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Server error' });
  }
};

// ["JavaScript", "mongodb"] -> Tag ids, creating any new tags
const toTagIds = async (names = []) => {
  const list = Array.isArray(names) ? names : [];
  const clean = [...new Set(list.map((n) => String(n).trim().toLowerCase()).filter(Boolean))];
  const ids = [];
  for (const name of clean) {
    const tag = (await Tag.findOne({ name })) || (await Tag.create({ name }));
    ids.push(tag._id);
  }
  return ids;
};

const withDetails = (query) =>
  query.populate('author', 'name avatarUrl').populate('tags', 'name slug');

exports.createPost = handle(async (req, res) => {
  const { title, content, tags, coverImage, status } = req.body || {};
  const post = await Post.create({
    title, content, coverImage, status,
    tags: await toTagIds(tags),
    author: req.user._id || req.user.id,
  });
  res.status(201).json(post);
});

exports.getPosts = handle(async (req, res) => {
  const { search, tag } = req.query;
  const filter = { status: 'published' };
  if (search) {
    const safe = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.title = { $regex: safe, $options: 'i' };
  }
  if (tag) {
    const found = await Tag.findOne({ slug: String(tag) });
    if (!found) return res.json([]);
    filter.tags = found._id;
  }
  res.json(await withDetails(Post.find(filter).sort({ createdAt: -1 })));
});

exports.getMyPosts = handle(async (req, res) => {
  const author = req.user._id || req.user.id;
  res.json(await withDetails(Post.find({ author }).sort({ updatedAt: -1 })));
});

exports.getPostBySlug = handle(async (req, res) => {
  const post = await withDetails(Post.findOne({ slug: req.params.slug, status: 'published' }));
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// Returns the post only if the logged-in user wrote it
const findOwnPost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return null;
  }
  if (post.author.toString() !== String(req.user._id || req.user.id)) {
    res.status(403).json({ message: 'You can only change your own posts' });
    return null;
  }
  return post;
};

exports.updatePost = handle(async (req, res) => {
  const post = await findOwnPost(req, res);
  if (!post) return;
  const body = req.body || {};
  for (const key of ['title', 'content', 'coverImage', 'status']) {
    if (body[key] !== undefined) post[key] = body[key];
  }
  if (body.content !== undefined) post.excerpt = undefined; // rebuild it
  if (body.tags !== undefined) post.tags = await toTagIds(body.tags);
  await post.save();
  res.json(post);
});

exports.deletePost = handle(async (req, res) => {
  const post = await findOwnPost(req, res);
  if (!post) return;
  await post.deleteOne();
  res.json({ message: 'Post deleted' });
});