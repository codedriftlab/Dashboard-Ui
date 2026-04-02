import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter(t => t.type === "expense");

  const highest = expenses.reduce((max, t) =>
    t.amount > (max?.amount || 0) ? t : max, {}
  );

  return (
    <div className="p-4 bg-yellow-100 mt-6">
      <h3>Insights</h3>
      <p>Highest Spending: {highest.category} ₹{highest.amount}</p>
    </div>
  );
}