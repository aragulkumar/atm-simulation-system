import React, { useState } from "react";
import { withdrawMoney } from "../services/api";
import { useNavigate } from "react-router-dom";

function Withdraw() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleWithdraw = async (e) => {
    e.preventDefault();
    try {
      const res = await withdrawMoney(parseFloat(amount));
      setMessage(`✅ ${res.data.message} | New Balance: ₹${res.data.newBalance}`);
      setAmount("");
    } catch (err) {
      setMessage(`❌ ${err.response?.data?.message || "Error occurred"}`);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>💸 Withdraw Money</h2>
        {message && <p style={styles.msg}>{message}</p>}
        <form onSubmit={handleWithdraw}>
          <input
            style={styles.input}
            type="number"
            placeholder="Enter amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            required
          />
          <button style={styles.button} type="submit">Withdraw</button>
        </form>
        <button style={styles.back} onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f2f5" },
  card: { background: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", width: "380px", textAlign: "center" },
  input: { width: "100%", padding: "10px", margin: "10px 0", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px", boxSizing: "border-box" },
  button: { width: "100%", padding: "12px", background: "#e74c3c", color: "#fff", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer" },
  back: { marginTop: "15px", background: "none", border: "none", color: "#007bff", cursor: "pointer", fontSize: "14px" },
  msg: { padding: "10px", background: "#fff0f0", borderRadius: "6px", fontSize: "14px" },
};

export default Withdraw;