import React from "react";
import { useExpenses } from "../context/ExpenseContext.jsx";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "./ExpenseChart.css";

const ExpenseChart = () => {
  const { expenses } = useExpenses();
  const data = expenses.map((exp) => ({
    name: exp.expense,
    amount: Number(exp.amount),
  }));

  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="amount" fill="#007bff" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
