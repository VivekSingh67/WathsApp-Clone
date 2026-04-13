const mongoose = require('mongoose');

const statusSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    type: { type: String, default: 'text' }, // 'text' or 'image'
  },
  { timestamps: true }
);

const Status = mongoose.model('Status', statusSchema);
module.exports = Status;
