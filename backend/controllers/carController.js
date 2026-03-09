const Car = require('../models/Car');
const Variant = require('../models/Variant');

// Get all cars
exports.getAllCars = async (req, res) => {
  try {
    const { category, fuelType, featured, latest, electric } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (fuelType) query.fuelType = fuelType;
    if (featured === 'true') query.isFeatured = true;
    if (latest === 'true') query.isLatest = true;
    if (electric === 'true') query.isElectric = true;
    
    const cars = await Car.find(query).sort({ price: 1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get car by ID
exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    const variants = await Variant.find({ carId: car._id });
    res.json({ car, variants });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create car
exports.createCar = async (req, res) => {
  try {
    const car = new Car(req.body);
    const savedCar = await car.save();
    res.status(201).json(savedCar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update car
exports.updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.json(car);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete car
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    await Variant.deleteMany({ carId: req.params.id });
    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get variants for a car
exports.getVariants = async (req, res) => {
  try {
    const variants = await Variant.find({ carId: req.params.carId });
    res.json(variants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create variant
exports.createVariant = async (req, res) => {
  try {
    const variant = new Variant(req.body);
    const savedVariant = await variant.save();
    res.status(201).json(savedVariant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update variant
exports.updateVariant = async (req, res) => {
  try {
    const variant = await Variant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!variant) {
      return res.status(404).json({ message: 'Variant not found' });
    }
    res.json(variant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete variant
exports.deleteVariant = async (req, res) => {
  try {
    const variant = await Variant.findByIdAndDelete(req.params.id);
    if (!variant) {
      return res.status(404).json({ message: 'Variant not found' });
    }
    res.json({ message: 'Variant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

