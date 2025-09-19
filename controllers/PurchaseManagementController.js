const Purchase = require("../models/PurchaseManagementModal");

// ✅ Create purchase
exports.create = async (req, res) => {
  try {
    const { supplier, material, unit, quantity, unit_per_price, total_price, note } = req.body;

    // purchase_image optional
    const purchase_image = req.file
      ? `/Assets/Purchases/${req.file.filename}`
      : null;

    const purchaseData = {
      supplier,
      material,
      unit,
      quantity,
      unit_per_price,
      total_price,
      note: note || null,
      purchase_image,
    };

    const result = await Purchase.createPurchase(purchaseData);

    res.status(201).json({
      message: "Purchase created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error creating Purchase:", err);
    res.status(500).json({
      message: "Error creating Purchase",
      error: err.message,
    });
  }
};

// ✅ Get all purchases
exports.getAll = async (req, res) => {
  try {
    const result = await Purchase.getAllPurchases();
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error fetching purchases:", err);
    res.status(500).send("Error fetching purchases");
  }
};


// ✅ Get purchase by ID
exports.getById = async (req, res) => {
  try {
    const result = await Purchase.getPurchaseById(req.params.id);
    if (result.rows.length === 0)
      return res.status(404).send("Purchase not found");
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching Purchase");
  }
};

// ✅ Update purchase
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { supplier, material, unit, quantity, unit_per_price, total_price, note } = req.body;

    const purchase_image = req.file
      ? `/Assets/Purchases/${req.file.filename}`
      : null;

    const existing = await Purchase.getPurchaseById(id);
    if (!existing.rows.length)
      return res.status(404).json({ message: "Purchase not found" });

    const purchaseData = {
      supplier,
      material,
      unit,
      quantity,
      unit_per_price,
      total_price,
      note: note || existing.rows[0].note,
      purchase_image: purchase_image || existing.rows[0].purchase_image,
    };

    const result = await Purchase.updatePurchase(id, purchaseData);

    res.status(200).json({
      message: "Purchase updated successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error updating Purchase:", err);
    res.status(500).json({
      message: "Error updating Purchase",
      error: err.message,
    });
  }
};

// ✅ Delete purchase
exports.delete = async (req, res) => {
  try {
    const result = await Purchase.deletePurchase(req.params.id);
    if (result.rowCount === 0)
      return res.status(404).send("Purchase not found");
    res.status(200).send("Purchase deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting Purchase");
  }
};

// ✅ Search purchases (supplier or material name)
exports.searchByKeyword = async (req, res) => {
  const { keyword } = req.params;
  try {
    const purchases = await Purchase.searchByKeyword(keyword);
    res.json(purchases);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
