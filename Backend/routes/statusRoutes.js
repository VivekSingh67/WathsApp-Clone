const express = require('express');
const { addStatus, getStatuses, deleteStatus } = require('../controllers/statusControllers');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, addStatus).get(protect, getStatuses);
router.route('/:id').delete(protect, deleteStatus);

module.exports = router;
