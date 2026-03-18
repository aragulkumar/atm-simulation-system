const express = require("express");
const router = express.Router();
const admin = require("firebase-admin");
const User = require("../models/User");

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ message: "Token is required" });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    const { uid, email, name } = decodedToken;

    let user = await User.findOne({ uid });

    if (!user) {
      user = await User.create({ uid, email, name: name || "ATM User" });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        uid: user.uid,
        email: user.email,
        name: user.name,
        balance: user.balance,
      },
    });
  } catch (error) {
    res.status(401).json({ message: "Invalid token", error: error.message });
  }
});

module.exports = router;