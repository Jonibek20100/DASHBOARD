const StatsCard = ({ title, value, icon, color }) => {
  const theme = {
    blue: "text-blue-500 bg-blue-500/10",
    emerald: "text-emerald-500 bg-emerald-500/10",
    red: "text-red-500 bg-red-500/10"
  };

  return (
    <div className="glass-card p-6 flex items-center justify-between group">
      <div>
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-3xl font-black text-white group-hover:scale-110 transition-transform origin-left">{value}</h3>
      </div>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${theme[color]}`}>
        {icon}
      </div>
    </div>
  );
};

export default StatsCard;