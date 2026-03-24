import { useNavigate } from "react-router-dom";
import { useAppStore } from "../app/store";

export default function Topbar() {
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center bg-white border-b px-4 md:px-6 py-3">
      <h1 className="font-semibold text-gray-700">Dashboard</h1>

      <button
        onClick={() => {
          logout();
          navigate("/");
        }}
        className="bg-red-400 hover:bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}
