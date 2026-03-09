const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

router.get('/', carController.getAllCars);
router.get('/:id', carController.getCarById);
router.post('/', carController.createCar);
router.put('/:id', carController.updateCar);
router.delete('/:id', carController.deleteCar);

// Variants
router.get('/:carId/variants', carController.getVariants);
router.post('/variants', carController.createVariant);
router.put('/variants/:id', carController.updateVariant);
router.delete('/variants/:id', carController.deleteVariant);

module.exports = router;

