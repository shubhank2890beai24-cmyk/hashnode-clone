const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true }, // raw Markdown
  excerpt: { type: String, maxlength: 250 },
  coverImage: { type: String, default: '' },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' }],
}, { timestamps: true });

// Fill in slug and excerpt automatically
postSchema.pre('validate', function () {
  if (this.title && !this.slug) {
    const base = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'post';
    // The id suffix keeps two posts with the same title unique
    this.slug = `${base}-${this._id.toString().slice(-6)}`;
  }

  if (this.content && !this.excerpt) {
    this.excerpt = this.content
      .replace(/```[\s\S]*?```/g, '')            // code blocks
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')      // images
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')   // links -> text
      .replace(/[#>*_`~]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 200);
  }
});

module.exports = mongoose.model('Post', postSchema);