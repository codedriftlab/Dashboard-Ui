import SummaryCards from "../components/SummaryCards";
import TransactionTable from "../components/TransactionTable";
import Charts from "../components/Charts";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";

export default function Dashboard() {
  return (
    <div>
      <RoleSwitcher />
      <SummaryCards />
      <Charts />
      <TransactionTable />
      <Insights />
    </div>
  );
}