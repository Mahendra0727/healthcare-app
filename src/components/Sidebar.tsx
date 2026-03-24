import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `block px-4 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-blue-100 text-blue-600 font-semibold"
        : "text-gray-600 hover:bg-blue-50"
    }`;

  return (
    <div className="w-64 bg-white border-r hidden md:flex flex-col">
      <div className="p-5 text-xl font-bold text-blue-500">Healthcare</div>

      <nav className="flex flex-col gap-2 px-4">
        <Link to="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
        <Link to="/patients" className={linkClass("/patients")}>
          Patients
        </Link>
        <Link to="/analytics" className={linkClass("/analytics")}>
          Analytics
        </Link>
      </nav>
    </div>
  );
}
