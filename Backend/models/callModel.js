const mongoose = require('mongoose');

const callSchema = mongoose.Schema(
  {
    caller: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, enum: ['video', 'audio'], default: 'audio' },
    status: { type: String, enum: ['missed', 'completed', 'declined'], default: 'missed' },
    duration: { type: Number, default: 0 }, // in seconds
  },
  { timestamps: true }
);

const Call = mongoose.model('Call', callSchema);

module.exports = Call;
