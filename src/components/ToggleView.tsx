export default function ToggleView({
  grid,
  setGrid,
}: {
  grid: boolean;
  setGrid: (val: boolean) => void;
}) {
  return (
    <button
      onClick={() => setGrid(!grid)}
      className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg shadow-sm"
    >
      {grid ? "List View" : "Grid View"}
    </button>
  );
}
