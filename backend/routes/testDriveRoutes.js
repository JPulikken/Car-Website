const express = require('express');
const router = express.Router();
const testDriveController = require('../controllers/testDriveController');

router.post('/', testDriveController.createTestDrive);
router.get('/', testDriveController.getAllTestDrives);
router.get('/stats', testDriveController.getTestDriveStats);
router.get('/:id', testDriveController.getTestDriveById);
router.put('/:id', testDriveController.updateTestDriveStatus);
router.delete('/:id', testDriveController.deleteTestDrive);

module.exports = router;

