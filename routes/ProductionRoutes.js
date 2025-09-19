const express = require("express");
const router = express.Router();
const productionController = require("../controllers/ProductionController");

// CRUD
router.post("/add-production", productionController.addProduction);
router.get("/getall-productionlist", productionController.getProductions);
router.get("/:id", productionController.getProductionById);
router.put("/serchby-production/:id", productionController.updateProduction);
router.delete("/delete-production/:id", productionController.deleteProduction);

// Search
router.get("/search/query", productionController.searchProductions);

module.exports = router;
