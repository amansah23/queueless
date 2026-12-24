export default function StatCard({
  title,
  value,
  icon: Icon,
  color
}) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mt-4">
        {value}
      </h2>
    </div>
  );
}