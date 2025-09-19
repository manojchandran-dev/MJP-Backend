const db = require("../config/db");

// ✅ Create purchase
exports.createPurchase = async (purchase) => {
  // Generate new purchase_id like PO1001
  const prefix = "PO";

  const lastIdResult = await db.query(
    "SELECT purchase_id FROM purchases ORDER BY purchase_id DESC LIMIT 1"
  );

  let newIdNumber = 1001; // starting number

  if (lastIdResult.rows.length > 0) {
    const lastId = lastIdResult.rows[0].purchase_id; // e.g. "PO1005"
    const lastNumber = parseInt(lastId.replace(prefix, ""), 10);
    newIdNumber = lastNumber + 1;
  }

  const newPurchaseId = `${prefix}${newIdNumber}`;

  const query = `
    INSERT INTO purchases (
      purchase_id,
      supplier,
      material,
      unit,
      quantity,
      unit_per_price,
      total_price,
      note,
      purchase_image
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
  `;

  const values = [
    newPurchaseId,
    purchase.supplier,
    purchase.material,
    purchase.unit,
    Number(purchase.quantity),
    Number(purchase.unit_per_price),
    Number(purchase.total_price),
    purchase.note || null,
    purchase.purchase_image || null,
  ];

  return db.query(query, values);
};



// ✅ Get all purchases
exports.getAllPurchases = async () => {
  const query = `
    SELECT 
      purchase_id,
      supplier,
      material,
      unit,
      quantity,
      unit_per_price,
      total_price,
      note,
      purchase_image,
      created_at
    FROM purchases
    ORDER BY created_at DESC
  `;
  return db.query(query);
};


// ✅ Get purchase by ID
exports.getPurchaseById = async (id) => {
  return db.query("SELECT * FROM purchases WHERE purchase_id = $1", [id]);
};

// ✅ Update purchase
exports.updatePurchase = async (id, purchase) => {
  const query = `
    UPDATE purchases
    SET
      supplier = $1,
      material = $2,
      unit = $3,
      quantity = $4,
      unit_per_price = $5,
      total_price = $6,
      note = $7,
      purchase_image = $8
    WHERE purchase_id = $9
    RETURNING *
  `;

  const values = [
    purchase.supplier,
    purchase.material,
    purchase.unit,
    Number(purchase.quantity),
    Number(purchase.unit_per_price),
    Number(purchase.total_price),
    purchase.note || null,
    purchase.purchase_image || null,
    id,
  ];

  return db.query(query, values);
};

// ✅ Delete purchase
exports.deletePurchase = async (id) => {
  return db.query("DELETE FROM purchases WHERE purchase_id = $1", [id]);
};

// ✅ Search (supplier or material)
exports.searchByKeyword = async (keyword) => {
  const query = `
    SELECT *
    FROM purchases
    WHERE supplier::text ILIKE $1
       OR material::text ILIKE $1
  `;
  const values = [`%${keyword}%`];
  const { rows } = await db.query(query, values);
  return rows;
};
