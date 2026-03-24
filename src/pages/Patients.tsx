import Layout from "../components/Layout";
import { useState } from "react";
import ToggleView from "../components/ToggleView";

const data = [
  { id: 1, name: "John Doe", age: 30 },
  { id: 2, name: "Alice Smith", age: 25 },
];

export default function Patients() {
  const [grid, setGrid] = useState(true);

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between gap-3 mb-4">
        <h1 className="text-xl font-semibold text-gray-700">Patients</h1>

        <ToggleView grid={grid} setGrid={setGrid} />
      </div>

      <div
        className={
          grid
            ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
            : "flex flex-col gap-2"
        }
      >
        {data.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded-xl border shadow-sm hover:shadow-md"
          >
            <h2 className="font-semibold text-gray-700">{p.name}</h2>
            <p className="text-gray-500 text-sm">Age: {p.age}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
