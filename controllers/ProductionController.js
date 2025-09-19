const Production = require("../models/ProductionModal");

// Create
exports.addProduction = async (req, res) => {
  try {
    const result = await Production.createProduction(req.body);
    res.status(201).json({ message: "Production created", data: result.rows[0] });
  } catch (err) {
    console.error("Error adding production:", err);
    res.status(500).json({ message: "Error adding production" });
  }
};

// Read All
exports.getProductions = async (req, res) => {
  try {
    const result = await Production.getAllProductions();
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching productions:", err);
    res.status(500).json({ message: "Error fetching productions" });
  }
};

// Read One
exports.getProductionById = async (req, res) => {
  try {
    const result = await Production.getProductionById(req.params.id);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching production:", err);
    res.status(500).json({ message: "Error fetching production" });
  }
};

// Update
exports.updateProduction = async (req, res) => {
  try {
    const result = await Production.updateProduction(req.params.id, req.body);
    res.json({ message: "Production updated", data: result.rows[0] });
  } catch (err) {
    console.error("Error updating production:", err);
    res.status(500).json({ message: "Error updating production" });
  }
};

// Delete
exports.deleteProduction = async (req, res) => {
  try {
    await Production.deleteProduction(req.params.id);
    res.json({ message: "Production deleted" });
  } catch (err) {
    console.error("Error deleting production:", err);
    res.status(500).json({ message: "Error deleting production" });
  }
};

// Search
exports.searchProductions = async (req, res) => {
  try {
    const keyword = req.query.q;
    const result = await Production.searchByKeyword(keyword);
    res.json(result);
  } catch (err) {
    console.error("Error searching productions:", err);
    res.status(500).json({ message: "Error searching productions" });
  }
};
