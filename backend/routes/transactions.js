const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const Transaction = require("../models/Transaction");

// GET /api/transactions
router.get("/", verifyToken, async (req, res) => {
  try {
    const transactions = await Transaction.find({ uid: req.user.uid }).sort({
      timestamp: -1,
    });

    res.status(200).json({ success: true, transactions });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;