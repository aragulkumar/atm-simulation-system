const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

// GET /api/account/balance
router.get("/balance", verifyToken, async (req, res) => {
  try {
    const user = await User.findOne({ uid: req.user.uid });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ success: true, balance: user.balance });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST /api/account/deposit
router.post("/deposit", verifyToken, async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Enter a valid deposit amount" });
  }

  try {
    const user = await User.findOne({ uid: req.user.uid });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.balance += amount;
    await user.save();

    await Transaction.create({
      uid: req.user.uid,
      type: "deposit",
      amount,
      balanceAfter: user.balance,
      status: "success",
    });

    res.status(200).json({
      success: true,
      message: `₹${amount} deposited successfully`,
      newBalance: user.balance,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST /api/account/withdraw
router.post("/withdraw", verifyToken, async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Enter a valid withdrawal amount" });
  }

  try {
    const user = await User.findOne({ uid: req.user.uid });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.balance < amount) {
      return res.status(400).json({ success: false, message: "Insufficient balance" });
    }

    user.balance -= amount;
    await user.save();

    await Transaction.create({
      uid: req.user.uid,
      type: "withdraw",
      amount,
      balanceAfter: user.balance,
      status: "success",
    });

    res.status(200).json({
      success: true,
      message: `₹${amount} withdrawn successfully`,
      newBalance: user.balance,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;