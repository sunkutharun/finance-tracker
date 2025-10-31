import React from "react";
import { useExpenses } from "../context/ExpenseContext.jsx";
import "./TotalBar.css";

const TotalBar = () => {
  const { expenses } = useExpenses();
  const total = expenses.reduce((sum, exp) => sum + Number(exp.amount || 0), 0);

  return (
    <div className="total-bar">
      <h2>Total Spent: ₹{total}</h2>
    </div>
  );
};

export default TotalBar;
