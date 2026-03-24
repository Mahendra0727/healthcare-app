import { Link, useNavigate } from "react-router-dom";
import { useAppStore } from "../app/store";

export default function Navbar() {
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap justify-between items-center bg-white border-b px-4 md:px-6 py-3">
      <h1 className="font-semibold text-lg text-blue-500">Healthcare</h1>

      <div className="flex gap-4 items-center text-gray-600">
        <Link className="hover:text-blue-500" to="/dashboard">
          Dashboard
        </Link>
        <Link className="hover:text-blue-500" to="/analytics">
          Analytics
        </Link>
        <Link className="hover:text-blue-500" to="/patients">
          Patients
        </Link>

        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="bg-red-400 hover:bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
