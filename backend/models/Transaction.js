const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
  uid: { type: String, required: true },
  type: { type: String, enum: ["deposit", "withdraw"], required: true },
  amount: { type: Number, required: true },
  balanceAfter: { type: Number },
  status: { type: String, enum: ["success", "failed"], default: "success" },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Transaction", TransactionSchema);