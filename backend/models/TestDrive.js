const mongoose = require('mongoose');

const testDriveSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  city: { type: String, required: true },
  dealerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Dealer' },
  carModel: { type: String, required: true },
  preferredDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TestDrive', testDriveSchema);

