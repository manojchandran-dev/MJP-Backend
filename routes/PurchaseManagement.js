const express = require("express");
const router = express.Router();
const purchaseController = require("../controllers/PurchaseManagementController");
const  uploadPurchase  = require("../middlewares/uploadPurchase");

// ✅ Add purchase
router.post(
  "/add-purchase",
  uploadPurchase.single("purchase_image"),
  purchaseController.create
);

// ✅ Get all purchases
router.get("/getall-purchases", purchaseController.getAll);

// ✅ Get purchase by ID
router.get("/searchby-purchase/:id", purchaseController.getById);

// ✅ Update purchase
router.put(
  "/update-purchase/:id",
  uploadPurchase.single("purchase_image"),
  purchaseController.update
);

// ✅ Delete purchase
router.delete("/delete-purchase/:id", purchaseController.delete);

// ✅ Search by supplier/material
router.get("/search/:keyword", purchaseController.searchByKeyword);

module.exports = router;
