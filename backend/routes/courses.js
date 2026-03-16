const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// GET /api/courses - List courses with optional filters
router.get('/', async (req, res) => {
  try {
    const { branch, difficulty, search, page = 1, limit = 12 } = req.query;
    const filter = {};

    if (branch && branch !== 'All') {
      filter.branch = branch;
    }
    if (difficulty && difficulty !== 'All') {
      filter.difficulty = difficulty;
    }
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    const total = await Course.countDocuments(filter);
    const courses = await Course.find(filter)
      .populate('instructor', 'name avatar institution specialization')
      .sort({ rating: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      courses,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/courses/:id - Single course detail
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name avatar institution bio specialization');

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
