const Status = require('../models/statusModel');

// @description     Add new status
// @route           POST /api/status
// @access          Protected
const addStatus = async (req, res) => {
  try {
    const { content, type } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Please provide status content' });
    }

    const status = await Status.create({
      user: req.user._id,
      content,
      type: type || 'text',
    });

    const fullStatus = await Status.findById(status._id).populate('user', '-password');
    res.status(201).json(fullStatus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @description     Get all recent statuses (last 24 hours) grouped by user
// @route           GET /api/status
// @access          Protected
const getStatuses = async (req, res) => {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const statuses = await Status.find({ createdAt: { $gte: twentyFourHoursAgo } })
      .populate('user', '-password')
      .sort({ createdAt: -1 });

    res.status(200).json(statuses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @description     Delete a status
// @route           DELETE /api/status/:id
// @access          Protected
const deleteStatus = async (req, res) => {
  try {
    const status = await Status.findById(req.params.id);

    if (!status) {
      return res.status(404).json({ message: 'Status not found' });
    }

    if (status.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this status' });
    }

    await Status.deleteOne({ _id: status._id });
    res.status(200).json({ message: 'Status removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addStatus, getStatuses, deleteStatus };
