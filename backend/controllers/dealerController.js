const Dealer = require('../models/Dealer');

// Get all dealers
exports.getAllDealers = async (req, res) => {
  try {
    const { city, state, pincode } = req.query;
    let query = { isActive: true };
    
    if (city) query.city = new RegExp(city, 'i');
    if (state) query.state = new RegExp(state, 'i');
    if (pincode) query.pincode = pincode;
    
    const dealers = await Dealer.find(query);
    res.json(dealers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get dealer by ID
exports.getDealerById = async (req, res) => {
  try {
    const dealer = await Dealer.findById(req.params.id);
    if (!dealer) {
      return res.status(404).json({ message: 'Dealer not found' });
    }
    res.json(dealer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create dealer
exports.createDealer = async (req, res) => {
  try {
    const dealer = new Dealer(req.body);
    const savedDealer = await dealer.save();
    res.status(201).json(savedDealer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update dealer
exports.updateDealer = async (req, res) => {
  try {
    const dealer = await Dealer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!dealer) {
      return res.status(404).json({ message: 'Dealer not found' });
    }
    res.json(dealer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete dealer
exports.deleteDealer = async (req, res) => {
  try {
    const dealer = await Dealer.findByIdAndDelete(req.params.id);
    if (!dealer) {
      return res.status(404).json({ message: 'Dealer not found' });
    }
    res.json({ message: 'Dealer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get unique cities
exports.getCities = async (req, res) => {
  try {
    const cities = await Dealer.distinct('city', { isActive: true });
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get unique states
exports.getStates = async (req, res) => {
  try {
    const states = await Dealer.distinct('state', { isActive: true });
    res.json(states);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

