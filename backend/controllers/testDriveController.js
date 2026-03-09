const TestDrive = require('../models/TestDrive');

// Create test drive booking
exports.createTestDrive = async (req, res) => {
  try {
    const testDrive = new TestDrive(req.body);
    const savedTestDrive = await testDrive.save();
    res.status(201).json(savedTestDrive);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all test drives (for admin)
exports.getAllTestDrives = async (req, res) => {
  try {
    const testDrives = await TestDrive.find()
      .populate('dealerId', 'name address city')
      .sort({ createdAt: -1 });
    res.json(testDrives);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get test drive by ID
exports.getTestDriveById = async (req, res) => {
  try {
    const testDrive = await TestDrive.findById(req.params.id)
      .populate('dealerId', 'name address city phone');
    if (!testDrive) {
      return res.status(404).json({ message: 'Test drive not found' });
    }
    res.json(testDrive);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update test drive status
exports.updateTestDriveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const testDrive = await TestDrive.findByIdAndUpdate(
      req.params.id, 
      { status },
      { new: true }
    );
    if (!testDrive) {
      return res.status(404).json({ message: 'Test drive not found' });
    }
    res.json(testDrive);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete test drive
exports.deleteTestDrive = async (req, res) => {
  try {
    const testDrive = await TestDrive.findByIdAndDelete(req.params.id);
    if (!testDrive) {
      return res.status(404).json({ message: 'Test drive not found' });
    }
    res.json({ message: 'Test drive deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get test drive statistics
exports.getTestDriveStats = async (req, res) => {
  try {
    const total = await TestDrive.countDocuments();
    const pending = await TestDrive.countDocuments({ status: 'pending' });
    const confirmed = await TestDrive.countDocuments({ status: 'confirmed' });
    const completed = await TestDrive.countDocuments({ status: 'completed' });
    
    res.json({ total, pending, confirmed, completed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

