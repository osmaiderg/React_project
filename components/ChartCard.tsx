interface ChartCardProps {
  title: string;
}

const ChartCard = ({ title }: ChartCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{title}</h2>
      <div className="h-64 flex items-center justify-center bg-gray-100 rounded-lg">
        <p className="text-gray-500">Chart placeholder - Ready for chart library integration</p>
      </div>
    </div>
  );
};

export default ChartCard;
