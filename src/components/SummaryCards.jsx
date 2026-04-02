import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function SummaryCards() {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="p-4 bg-green-200">Balance: ₹{balance}</div>
      <div className="p-4 bg-blue-200">Income: ₹{income}</div>
      <div className="p-4 bg-red-200">Expense: ₹{expense}</div>
    </div>
  );
}