const db = require("../config/db");
const pool = require("../config/db"); // <-- Import pool

const generateProductId = async () => {
  const result = await db.query(`
    SELECT product_id FROM product_master
    ORDER BY created_at DESC LIMIT 1
  `);

  if (result.rows.length === 0) {
    return "PRO1001";
  }

  const lastId = result.rows[0].product_id; // e.g. PRO1007
  const number = parseInt(lastId.replace("PRO", ""));
  return "PRO" + (number + 1);
};

exports.createProduct = async (product) => {
  const query = `
    INSERT INTO product_master (
      product_id, product_name, size, price, product_image, created_at
    )
    VALUES ($1, $2, $3, $4, $5, NOW())
    RETURNING *
  `;

  const product_id = await generateProductId();
  const values = [
    product_id,
    product.product_name,
    product.size,
    product.price,
    product.product_image,
  ];

  return db.query(query, values);
};

exports.getAllProducts = async () => {
  return db.query("SELECT * FROM product_master ORDER BY product_id DESC");
};

exports.getProductById = async (id) => {
  return db.query("SELECT * FROM product_master WHERE product_id = $1", [id]);
};

exports.updateProduct = async (id, product) => {
  const query = `
    UPDATE product_master
    SET
      product_name = $1,
      size = $2,
      price = $3,
      product_image = $4
    WHERE product_id = $5
    RETURNING *
  `;

  const values = [
    product.product_name,
    product.size,
    product.price,
    product.product_image,
    id,
  ];

  return db.query(query, values);
};

exports.deleteProduct = async (id) => {
  return db.query("DELETE FROM product_master WHERE product_id = $1", [id]);
};
exports.searchByKeyword = async (keyword) => {
 const query = `
    SELECT *
    FROM product_master
    WHERE product_name ILIKE $1
       OR size ILIKE $1
  `;
  const values = [`%${keyword}%`];
  const { rows } = await pool.query(query, values);
  return rows;
};