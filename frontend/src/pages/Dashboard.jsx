import React, { useEffect, useState } from "react";
import { getBalance } from "../services/api";
import { auth } from "/firebase/firebaseConfig.js";
import { signOut } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const [balance, setBalance] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getBalance()
      .then((res) => setBalance(res.data.balance))
      .catch((err) => console.error(err));
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🏧 Smart ATM Simulator</h2>
        <p>Welcome, {auth.currentUser?.email}</p>

        <div style={styles.balanceBox}>
          <p style={styles.balanceLabel}>Current Balance</p>
          <h1 style={styles.balanceAmount}>
            ₹{balance !== null ? balance.toFixed(2) : "Loading..."}
          </h1>
        </div>

        <div style={styles.menu}>
          <Link to="/deposit"><button style={styles.btn}>💰 Deposit</button></Link>
          <Link to="/withdraw"><button style={styles.btn}>💸 Withdraw</button></Link>
          <Link to="/transactions"><button style={styles.btn}>📋 Transactions</button></Link>
          <button style={{ ...styles.btn, background: "#e74c3c" }} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f2f5" },
  card: { background: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", width: "400px", textAlign: "center" },
  balanceBox: { background: "#1a1a2e", borderRadius: "10px", padding: "20px", margin: "20px 0" },
  balanceLabel: { color: "#aaa", margin: 0 },
  balanceAmount: { color: "#fff", margin: "8px 0 0 0", fontSize: "36px" },
  menu: { display: "flex", flexDirection: "column", gap: "12px" },
  btn: { padding: "12px", fontSize: "15px", borderRadius: "8px", border: "none", background: "#1a1a2e", color: "#fff", cursor: "pointer", width: "100%" },
};

export default Dashboard;