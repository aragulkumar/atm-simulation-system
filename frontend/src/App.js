import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Transactions from "./pages/Transactions";
import { useAuthState } from "./hooks/useAuthState";

function App() {
  const { user, loading } = useAuthState();

  if (loading) return <div style={{ textAlign: "center", marginTop: "50px" }}>Loading...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/deposit" element={user ? <Deposit /> : <Navigate to="/" />} />
        <Route path="/withdraw" element={user ? <Withdraw /> : <Navigate to="/" />} />
        <Route path="/transactions" element={user ? <Transactions /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;