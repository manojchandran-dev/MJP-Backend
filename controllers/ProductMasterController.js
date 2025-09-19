const Product = require("../models/ProductMasterModel");

exports.create = async (req, res) => {
  try {
    const { product_name, size, price } = req.body;
    const product_image = req.file
      ? `/Assets/Products/${req.file.filename}`
      : null;

    const productData = {
      product_name,
      size,
      price,
      product_image,
    };

    console.log("📥 Final productData:", productData);

    const result = await Product.createProduct(productData);
    res.status(201).json({
      message: "Product created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error creating product:", err);
    res.status(500).json({
      message: "Error creating product",
      error: err.message,
    });
  }
};



exports.getAll = async (req, res) => {
  try {
    const result = await Product.getAllProducts();
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching products");
  }
};

exports.getById = async (req, res) => {
  try {
    const result = await Product.getProductById(req.params.id);
    if (result.rows.length === 0)
      return res.status(404).send("Product not found");
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching product");
  }
};

exports.update = async (req, res) => {
  try {
    console.log("🔥 req.body:", req.body);
    console.log("🔥 req.file:", req.file);

    if (!req.body) {
      return res.status(400).json({ error: "Missing body data" });
    }

    const {
      product_name,
      size,
      price,
      product_image: existingImage,
    } = req.body;

    const product_image = req.file
      ? `/Assets/Products/${req.file.filename}`
      : existingImage || null;

    const updatedProduct = {
      product_name,
      size,
      price,
      product_image,
    };

    const result = await Product.updateProduct(req.params.id, updatedProduct);

    if (result.rows.length === 0) {
      return res.status(404).send("Product not found");
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).send("Error updating product");
  }
};


exports.searchByProduct = async (req, res) => {
  console.log("Search API hit");
  const { keyword } = req.params;

  try {
    const products = await Product.searchByKeyword(keyword);
    res.json(products);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.delete = async (req, res) => {
  try {
    const result = await Product.deleteProduct(req.params.id);
    if (result.rowCount === 0) return res.status(404).send("Product not found");
    res.status(200).send("Product deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting product");
  }
};
