import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-blue-900 text-white fixed">

      <div className="text-2xl font-bold p-6 border-b border-blue-700">
        AI CRM HCP
      </div>

      <nav className="flex flex-col p-4 space-y-3">

        <NavLink
          to="/dashboard"
          className="p-2 rounded hover:bg-blue-700"
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/hcp"
          className="p-2 rounded hover:bg-blue-700"
        >
          👨‍⚕️ HCP List
        </NavLink>

        <NavLink
          to="/add-hcp"
          className="p-2 rounded hover:bg-blue-700"
        >
          ➕ Add HCP
        </NavLink>

        <NavLink
          to="/log-interaction"
          className="p-2 rounded hover:bg-blue-700"
        >
          📝 Log Interaction
        </NavLink>

      </nav>

    </div>
  );
}