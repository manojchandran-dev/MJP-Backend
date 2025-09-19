const db = require("../config/db");

// Generate category-based material ID
// async function generateMaterialId(category) {
//   const prefixMap = {
//     cloth: "CLO",
//     elastic: "ELS",
//     thread: "TRD",
//     chemical: "CHE",
//   };

//   const prefix = prefixMap[category.toLowerCase()];
//   if (!prefix) throw new Error(`Unknown category: ${category}`);

//   // Ensure material_id is treated as text for LIKE
//   const result = await db.query(
//     `SELECT material_id
//      FROM raw_materials
//      WHERE material_id::text LIKE $1
//      ORDER BY material_id DESC
//      LIMIT 1`,
//     [`${prefix}%`]
//   );

//   let nextNumber = 1001;
//   if (result.rows.length > 0) {
//     const lastId = result.rows[0].material_id;
//     const lastNumber = parseInt(lastId.replace(prefix, ""), 10);
//     nextNumber = lastNumber + 1;
//   }

//   return `${prefix}${nextNumber}`;
// }
const generateMaterialId = async () => {
  const result = await db.query(`
    SELECT material_id 
    FROM raw_materials
    WHERE material_id ~ '^MAT[0-9]+$'
    ORDER BY CAST(SUBSTRING(material_id FROM 4) AS INTEGER) DESC
    LIMIT 1
  `);

  if (result.rows.length === 0) {
    return "MAT1001";
  }

  const lastId = result.rows[0].material_id; // e.g. MAT1007
  const lastNumber = parseInt(lastId.replace("MAT", ""), 10) || 1000;
  return "MAT" + (lastNumber + 1);
};


// Create material
exports.createMaterial = async (material) => {
  const material_id = await generateMaterialId();

  const query = `
    INSERT INTO raw_materials (
      material_id,
      category,
      unit,
      open_stock_date,
      material_image
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;

  const now = new Date();

  const values = [
    material_id,
    material.category,
    material.unit,
    material.open_stock_date || now,
    material.material_image,
  ];

  return db.query(query, values);
};

// Get all materials
exports.getAllMaterials = async () => {
  return db.query("SELECT * FROM raw_materials ORDER BY open_stock_date DESC");
};

// Get material by ID
exports.getMaterialById = async (id) => {
  return db.query("SELECT * FROM raw_materials WHERE material_id = $1", [id]);
};

// Update material
exports.updateMaterial = async (id, material) => {
  const query = `
    UPDATE raw_materials
    SET
      category = $1,
      unit = $2,
      open_stock_date = $3,
      material_image = $4
    WHERE material_id = $5
    RETURNING *
  `;

  const values = [
    material.category,
    material.unit,
    material.open_stock_date, // keep original open date
    material.material_image,
    id,
  ];

  return db.query(query, values);
};

// Delete material
exports.deleteMaterial = async (id) => {
  return db.query("DELETE FROM raw_materials WHERE material_id = $1", [id]);
};

// Search by keyword
exports.searchByKeyword = async (keyword) => {
  const query = `
    SELECT *
    FROM raw_materials
    WHERE category::text ILIKE $1
       OR unit::text ILIKE $1
  `;
  const values = [`%${keyword}%`];
  const { rows } = await db.query(query, values);
  return rows;
};
