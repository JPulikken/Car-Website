const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tagline: { type: String },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  fuelType: { type: String, required: true },
  transmission: { type: String, required: true },
  mileage: { type: String },
  engine: { type: String },
  power: { type: String },
  torque: { type: String },
  seating: { type: Number },
  images: [{ type: String }],
  features: {
    infotainment: [String],
    safety: [String],
    connectivity: [String],
    comfort: [String]
  },
  description: { type: String },
  isFeatured: { type: Boolean, default: false },
  isLatest: { type: Boolean, default: false },
  isElectric: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Car', carSchema);

