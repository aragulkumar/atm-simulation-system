import React, { useEffect, useState } from "react";
import { getTransactions } from "../services/api";
import { useNavigate } from "react-router-dom";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getTransactions()
      .then((res) => {
        setTransactions(res.data.transactions);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>📋 Transaction History</h2>
        {loading ? (
          <p>Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Type</th>
                <th style={styles.th}>Amount (₹)</th>
                <th style={styles.th}>Balance After (₹)</th>
                <th style={styles.th}>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id}>
                  <td style={{ ...styles.td, color: t.type === "deposit" ? "green" : "red", fontWeight: "bold" }}>
                    {t.type === "deposit" ? "⬆ Deposit" : "⬇ Withdraw"}
                  </td>
                  <td style={styles.td}>{t.amount.toFixed(2)}</td>
                  <td style={styles.td}>{t.balanceAfter.toFixed(2)}</td>
                  <td style={styles.td}>{new Date(t.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button style={styles.back} onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "flex-start", minHeight: "100vh", background: "#f0f2f5", padding: "30px 10px" },
  card: { background: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", width: "100%", maxWidth: "750px", textAlign: "center" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "15px" },
  th: { background: "#1a1a2e", color: "#fff", padding: "10px", fontSize: "14px" },
  td: { padding: "10px", borderBottom: "1px solid #eee", fontSize: "14px" },
  back: { marginTop: "20px", background: "none", border: "none", color: "#007bff", cursor: "pointer", fontSize: "14px" },
};

export default Transactions;