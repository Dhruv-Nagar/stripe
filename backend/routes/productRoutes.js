const express = require("express");
const router = express.Router();

// Test route → GET /api/products/test
router.get("/test", (req, res) => {
  res.json({ message: "Product route working ✅" });
});

module.exports = router;
