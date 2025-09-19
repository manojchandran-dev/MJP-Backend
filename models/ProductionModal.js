const db = require("../config/db");
const pool = require("../config/db");

// Generate custom Production ID (like PRO1001 → PRD1001)
const generateProductionId = async () => {
  const result = await db.query(`
    SELECT production_id FROM productions
    ORDER BY created_at DESC LIMIT 1
  `);

  if (result.rows.length === 0) {
    return "PRD1001";
  }

  const lastId = result.rows[0].production_id; // e.g. PRD1007
  const number = parseInt(lastId.replace("PRD", ""));
  return "PRD" + (number + 1);
};

// Create Production
exports.createProduction = async (production) => {
  const query = `
    INSERT INTO productions (
      production_id, production_name, size, unit, quantity, unit_per_price, total_price, date, created_at
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())
    RETURNING *
  `;

  const production_id = await generateProductionId();
  const values = [
    production_id,
    production.production_name,
    production.size,
    production.unit,
    production.quantity,
    production.unit_per_price,
    production.total_price,
    production.date, // must be YYYY-MM-DD in DB
  ];

  return db.query(query, values);
};

// Get All Productions
exports.getAllProductions = async () => {
  return db.query(`
    SELECT id, production_id, production_name, size, unit, quantity, unit_per_price, total_price,
           TO_CHAR(date, 'DD-MM-YYYY') as date
    FROM productions
    ORDER BY created_at DESC
  `);
};

// Get Production By ID
exports.getProductionById = async (id) => {
  return db.query(
    `SELECT id, production_id, production_name, size, unit, quantity, unit_per_price, total_price,
            TO_CHAR(date, 'DD-MM-YYYY') as date
     FROM productions WHERE production_id = $1`,
    [id]
  );
};

// Update Production
exports.updateProduction = async (id, production) => {
  const query = `
    UPDATE productions
    SET
      production_name = $1,
      size = $2,
      unit = $3,
      quantity = $4,
      unit_per_price = $5,
      total_price = $6,
      date = $7
    WHERE production_id = $8
    RETURNING *
  `;

  const values = [
    production.production_name,
    production.size,
    production.unit,
    production.quantity,
    production.unit_per_price,
    production.total_price,
    production.date, // still YYYY-MM-DD in DB
    id,
  ];

  return db.query(query, values);
};

// Delete Production
exports.deleteProduction = async (id) => {
  return db.query("DELETE FROM productions WHERE production_id = $1", [id]);
};

// Search by keyword
exports.searchByKeyword = async (keyword) => {
  const query = `
    SELECT id, production_id, production_name, size, unit, quantity, unit_per_price, total_price,
           TO_CHAR(date, 'DD-MM-YYYY') as date
    FROM productions
    WHERE production_name ILIKE $1
       OR size ILIKE $1
       OR unit ILIKE $1
  `;
  const values = [`%${keyword}%`];
  const { rows } = await pool.query(query, values);
  return rows;
};
