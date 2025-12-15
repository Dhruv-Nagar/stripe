const express = require("express");
const router = express.Router();
const {
  createCheckoutSession,
  getAllTransactions,
} = require("../config/controllers/paymentController");

router.post("/create-checkout-session", createCheckoutSession);
router.post("/transactions", getAllTransactions);

module.exports = router;
