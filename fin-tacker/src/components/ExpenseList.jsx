
import React, { useEffect, useState } from "react";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import "./ExpenseList.css";

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "expenses"), (snapshot) => {
      setExpenses(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const deleteExpense = async (id) => {
    await deleteDoc(doc(db, "expenses", id));
  };

  return (
    <div className="list">
      {expenses.map((exp) => (
        <div key={exp.id} className="item">
          <span>{exp.expense}</span>
          <span>₹{exp.amount}</span>
          <button onClick={() => deleteExpense(exp.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
