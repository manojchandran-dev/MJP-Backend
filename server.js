const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./config/db");

const productRoutes = require("./routes/ProductMasterRoutes");
const rawMaterialRoutes = require("./routes/RawMaterialRoutes");
const purchaseRoutes = require("./routes/PurchaseManagement"); // ✅ NEW
const production =require("./routes/ProductionRoutes")
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files from Assets folder
app.use(
  "/Assets/Products",
  express.static(path.join(__dirname, "Assets/Products"))
);
app.use(
  "/Assets/Materials",
  express.static(path.join(__dirname, "Assets/Materials"))
);
app.use(
  "/Assets/Purchases",
  express.static(path.join(__dirname, "Assets/Purchases"))
); // ✅ NEW


// Log incoming requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Connect to PostgreSQL
db.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch((err) => console.error("❌ DB connection error:", err.message));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/raw-materials", rawMaterialRoutes);
app.use("/api/purchases", purchaseRoutes); // ✅ NEW
app.use("/api/production", production); // ✅ NEW


// Default route
app.get("/", (req, res) => {
  res.send("Hello Backend 👋");
});

// 404 handler
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

const PORT = 5100;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
