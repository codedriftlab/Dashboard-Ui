import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function TransactionTable() {
  const { transactions, role, setTransactions } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    const newItem = {
      id: Date.now(),
      date: "2026-04-04",
      amount: 1500,
      category: "New",
      type: "expense",
    };
    setTransactions([...transactions, newItem]);
  };

  return (
    <div>
      <input
        placeholder="Search category..."
        className="border p-2 mb-3"
        onChange={(e) => setSearch(e.target.value)}
      />

      {role === "admin" && (
        <button onClick={addTransaction} className="bg-black text-white p-2 mb-3">
          Add Transaction
        </button>
      )}

      <table className="w-full border">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan="4">No Data</td></tr>
          ) : (
            filtered.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}