const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: String,
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
  createdAt: { type: Date, default: Date.now },
});

const lessonSchema = new mongoose.Schema({
  title: String,
  duration: String,
  type: { type: String, enum: ['video', 'reading', 'quiz', 'assignment'], default: 'video' },
});

const moduleSchema = new mongoose.Schema({
  title: String,
  lessons: [lessonSchema],
  duration: String,
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  longDescription: {
    type: String,
    default: '',
  },
  branch: {
    type: String,
    required: true,
    enum: [
      'Computer Science',
      'Mechanical Engineering',
      'Civil Engineering',
      'Chemical Engineering',
      'Electrical Engineering',
      'Electronics Engineering',
    ],
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
  },
  duration: {
    type: String,
    required: true,
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  enrollmentCount: {
    type: Number,
    default: 0,
  },
  price: {
    type: Number,
    default: 0,
  },
  thumbnail: {
    type: String,
    default: '',
  },
  modules: [moduleSchema],
  reviews: [reviewSchema],
  learningOutcomes: [String],
  prerequisites: [String],
  language: {
    type: String,
    default: 'English',
  },
  certificate: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

courseSchema.pre('save', async function () {
  if (!this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
});

module.exports = mongoose.model('Course', courseSchema);
