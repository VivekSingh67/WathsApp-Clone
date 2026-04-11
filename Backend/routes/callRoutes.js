const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const Call = require('../models/callModel');

const router = express.Router();

// @desc    Fetch all calls for logged in user
// @route   GET /api/calls
router.get('/', protect, async (req, res) => {
  try {
    const calls = await Call.find({
      $or: [{ caller: req.user._id }, { receiver: req.user._id }],
    })
      .populate('caller', 'name pic')
      .populate('receiver', 'name pic')
      .sort({ createdAt: -1 });

    res.json(calls);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching calls' });
  }
});

// @desc    Log a new call
// @route   POST /api/calls
router.post('/', protect, async (req, res) => {
  const { caller, receiver, type, status, duration } = req.body;

  if (!receiver || !type) {
    return res.status(400).json({ message: 'Receiver and type are required' });
  }

  try {
    const newCall = await Call.create({
      // caller can be explicitly provided (e.g. when receiver logs a declined call)
      // otherwise defaults to the authenticated user (who initiated the API call)
      caller: caller || req.user._id,
      receiver,
      type,
      status: status || 'missed',
      duration: duration || 0,
    });

    const fullCall = await Call.findById(newCall._id)
      .populate('caller', 'name pic')
      .populate('receiver', 'name pic');

    res.status(201).json(fullCall);
  } catch (error) {
    console.error('Error logging call:', error);
    res.status(500).json({ message: 'Error logging call' });
  }
});

module.exports = router;
