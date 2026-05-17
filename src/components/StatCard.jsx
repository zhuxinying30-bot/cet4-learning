export default function StatCard({ icon, label, value, color = "accent" }) {
  const colorMap = {
    accent: "from-accent/20 to-accent/5 border-accent/30",
    green: "from-green-500/20 to-green-500/5 border-green-500/30",
    orange: "from-orange-500/20 to-orange-500/5 border-orange-500/30",
    purple: "from-purple-500/20 to-purple-500/5 border-purple-500/30",
  };

  return (
    <div
      className={`bg-gradient-to-br ${colorMap[color]} border rounded-xl p-5 card-transition hover:scale-105`}
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-sm text-text-secondary mt-1">{label}</div>
    </div>
  );
}
