import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-gray-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-6">My Dashboard</h1>

      <nav className="flex flex-col gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/users">Users</Link>
      </nav>
    </div>
  );
}