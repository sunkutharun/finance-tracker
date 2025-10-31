
import React from "react";
import AddExpense from "./components/AddExpense.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
import TotalBar from "./components/TotalBar.jsx";
import ExpenseChart from "./components/ExpenseChart.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

function App() {
  return (
    <ExpenseProvider>
      <div className="App">
        <h1>💰 Personal Finance Tracker</h1>
        <ThemeToggle/>
        <AddExpense />
        <TotalBar />
        <ExpenseChart />
        <ExpenseList />
      </div>
    </ExpenseProvider>
  );
}

export default App;

