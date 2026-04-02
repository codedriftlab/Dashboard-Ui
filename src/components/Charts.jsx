import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from "recharts";

export default function Charts() {
  const { transactions } = useContext(AppContext);

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      {/* Line Chart */}
      <LineChart width={300} height={200} data={transactions}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" />
      </LineChart>

      {/* Pie Chart */}
      <PieChart width={300} height={200}>
        <Pie data={transactions} dataKey="amount" nameKey="category" />
      </PieChart>
    </div>
  );
}