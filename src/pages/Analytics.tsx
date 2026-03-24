import Layout from "../components/Layout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", patients: 30 },
  { name: "Feb", patients: 50 },
  { name: "Mar", patients: 40 },
];

export default function Analytics() {
  return (
    <Layout>
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="mb-4 font-semibold text-gray-700">Patient Growth</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="patients" fill="#60a5fa" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}
