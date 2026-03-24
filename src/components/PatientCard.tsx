import { Patient } from "../types";

export default function PatientCard({ patient }: { patient: Patient }) {
  return (
    <div className="bg-white p-4 rounded-xl border shadow-sm hover:shadow-md transition">
      <h2 className="font-semibold text-gray-700">{patient.name}</h2>

      <p className="text-gray-500 text-sm">Age: {patient.age}</p>
    </div>
  );
}
