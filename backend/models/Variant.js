const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  fuelType: { type: String, required: true },
  transmission: { type: String, required: true },
  mileage: { type: String },
  engine: { type: String },
  features: [String],
  colors: [{ name: String, hex: String, image: String }]
});

module.exports = mongoose.model('Variant', variantSchema);

