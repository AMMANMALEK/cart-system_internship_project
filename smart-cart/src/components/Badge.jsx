export default function Badge({ label, color = "orange" }) {
  const colors = {
    orange: "bg-orange-100 text-orange-700 border border-orange-300",
    green: "bg-green-100 text-green-700 border border-green-300",
    blue: "bg-blue-100 text-blue-700 border border-blue-300",
    red: "bg-red-100 text-red-700 border border-red-300",
  };

  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[color]}`}>
      {label}
    </span>
  );
}
