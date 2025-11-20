const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// POST: Create new feedback
router.post('/submit', async (req, res) => {
  try {
    const { userName, userEmail, userPhone, rating, message, category } = req.body;

    // Validation
    if (!userName || !userEmail || !userPhone || !rating || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    if (message.length < 10 || message.length > 1000) {
      return res.status(400).json({ error: 'Message must be between 10 and 1000 characters' });
    }

    const feedback = new Feedback({
      userName,
      userEmail,
      userPhone,
      rating,
      message,
      category: category || 'Other',
    });

    await feedback.save();
    res.status(201).json({ success: true, message: 'Feedback submitted successfully', data: feedback });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// GET: Retrieve all feedback with optional filtering
router.get('/all', async (req, res) => {
  try {
    const { rating, category, sortBy } = req.query;
    let query = {};

    // Filter by rating if provided
    if (rating) {
      query.rating = parseInt(rating);
    }

    // Filter by category if provided
    if (category) {
      query.category = category;
    }

    let feedbacks = await Feedback.find(query);

    // Sort by date (default: newest first)
    if (sortBy === 'oldest') {
      feedbacks.sort((a, b) => a.createdAt - b.createdAt);
    } else {
      feedbacks.sort((a, b) => b.createdAt - a.createdAt);
    }

    res.status(200).json({ success: true, count: feedbacks.length, data: feedbacks });
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// GET: Get feedback statistics
router.get('/stats', async (req, res) => {
  try {
    const totalFeedback = await Feedback.countDocuments();
    const averageRating = await Feedback.aggregate([
      { $group: { _id: null, avgRating: { $avg: '$rating' } } },
    ]);

    const ratingDistribution = await Feedback.aggregate([
      { $group: { _id: '$rating', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({
      success: true,
      totalFeedback,
      averageRating: averageRating[0]?.avgRating || 0,
      ratingDistribution,
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// GET: Get feedback by ID
router.get('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.status(200).json({ success: true, data: feedback });
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// DELETE: Delete feedback by ID
router.delete('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);

    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.status(200).json({ success: true, message: 'Feedback deleted successfully' });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

module.exports = router;
