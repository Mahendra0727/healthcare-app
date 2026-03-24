import Layout from "../components/Layout";
import { Users, Calendar, DollarSign, Bell } from "lucide-react";
import { showNotification } from "../services/notification";

export default function Dashboard() {
  return (
    <Layout>
      {/* TOP SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
        <h1 className="text-xl md:text-2xl font-semibold text-gray-700">
          Dashboard Overview
        </h1>

        <button
          onClick={showNotification}
          className="flex items-center gap-2 bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg shadow-sm"
        >
          <Bell size={16} />
          Test Notification
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* Patients */}
        <div className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition flex items-center justify-between">
          <div>
            <p className="text-gray-500">Patients</p>
            <h2 className="text-3xl font-bold text-blue-500">120</h2>
          </div>
          <Users className="text-blue-400" />
        </div>

        {/* Appointments */}
        <div className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition flex items-center justify-between">
          <div>
            <p className="text-gray-500">Appointments</p>
            <h2 className="text-3xl font-bold text-blue-500">45</h2>
          </div>
          <Calendar className="text-blue-400" />
        </div>

        {/* Revenue */}
        <div className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition flex items-center justify-between">
          <div>
            <p className="text-gray-500">Revenue</p>
            <h2 className="text-3xl font-bold text-red-400">$12,000</h2>
          </div>
          <DollarSign className="text-red-400" />
        </div>
      </div>
    </Layout>
  );
}
