const express = require("express");
const router = express.Router();
const { login } = require("../config/controllers/authController");

// Example route: GET /api/auth/test
router.get("/test", (req, res) => {
  res.json({ message: "Auth route working ✅" });
});
router.post("/login", login);

module.exports = router;
