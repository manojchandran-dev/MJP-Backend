const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductMasterController');
const upload = require('../middlewares/uploadProduct');

// Add Product
router.post('/add-product', upload.single('product_image'), productController.create);

// Get All Products
router.get('/getall-product', productController.getAll);

// Get Product by ID
router.get('/searchby-product/:id', productController.getById);

// Update Product
router.put('/update-product/:id', upload.single('product_image'), productController.update);

// Delete Product
router.delete('/delete-product/:id', productController.delete);
router.get('/search/:keyword', productController.searchByProduct);

module.exports = router;
