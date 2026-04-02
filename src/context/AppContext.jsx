import { createContext, useState } from "react";

export const AppContext = createContext();

const dummyData = [
  { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-02", amount: 1000, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-03", amount: 2000, category: "Shopping", type: "expense" },
];

export default function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(dummyData);
  const [role, setRole] = useState("viewer");

  return (
    <AppContext.Provider value={{ transactions, setTransactions, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
}