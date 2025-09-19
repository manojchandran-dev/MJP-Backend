const Material = require("../models/RawMaterialModel");

// Create material
exports.create = async (req, res) => {
  try {
    const { category, unit, open_stock, current_stock } = req.body;

    const material_image = req.file
      ? `/Assets/Materials/${req.file.filename}`
      : null;

    const now = new Date();

    const materialData = {
      category,
      unit,
      open_stock,
      open_stock_date: now,
      current_stock,
      current_stock_date: now,
      material_image,
    };

    const result = await Material.createMaterial(materialData);

    res.status(201).json({
      message: "Material created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error creating Material:", err);
    res.status(500).json({
      message: "Error creating Material",
      error: err.message,
    });
  }
};

// Get all materials
exports.getAll = async (req, res) => {
  try {
    const result = await Material.getAllMaterials();
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching materials");
  }
};

// Get material by ID
exports.getById = async (req, res) => {
  try {
    const result = await Material.getMaterialById(req.params.id);
    if (result.rows.length === 0)
      return res.status(404).send("Material not found");
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching Material");
  }
};

// Update material
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, unit, open_stock, current_stock } = req.body;

    const material_image = req.file
      ? `/Assets/Materials/${req.file.filename}`
      : null;

    const existing = await Material.getMaterialById(id);
    if (!existing.rows.length)
      return res.status(404).json({ message: "Material not found" });

    const now = new Date();

    const materialData = {
      category,
      unit,
      open_stock,
      open_stock_date: existing.rows[0].open_stock_date, // original
      current_stock,
      current_stock_date: now, // updated
      material_image: material_image || existing.rows[0].material_image,
    };

    const result = await Material.updateMaterial(id, materialData);

    res.status(200).json({
      message: "Material updated successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error updating Material:", err);
    res.status(500).json({
      message: "Error updating Material",
      error: err.message,
    });
  }
};

// Delete material
exports.delete = async (req, res) => {
  try {
    const result = await Material.deleteMaterial(req.params.id);
    if (result.rowCount === 0)
      return res.status(404).send("Material not found");
    res.status(200).send("Material deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting Material");
  }
};

// Search materials
exports.searchByMaterial = async (req, res) => {
  const { keyword } = req.params;
  try {
    const materials = await Material.searchByKeyword(keyword);
    res.json(materials);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
