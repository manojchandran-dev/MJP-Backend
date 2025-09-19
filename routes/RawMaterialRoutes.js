const express = require('express');
const router = express.Router();
const materialController = require('../controllers/RawMaterialController');
const upload = require('../middlewares/uploadMaterial');

// Add material
router.post('/add-material', upload.single('material_image'), materialController.create);

// Get All material
router.get('/getall-material', materialController.getAll);

// Get material by ID
router.get('/searchby-material/:id', materialController.getById);

// Update material
router.put('/update-material/:id', upload.single('material_image'), materialController.update);

// Delete material
router.delete('/delete-material/:id', materialController.delete);
router.get('/search/:keyword', materialController.searchByMaterial);

module.exports = router;
