import { IconType } from 'react-icons';

interface DashboardCardProps {
  stat: {
    id: number;
    title: string;
    value: string;
    icon: IconType;
    color: string;
    change: string;
  };
}

const DashboardCard = ({ stat }: DashboardCardProps) => {
  const Icon = stat.icon;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`${stat.color} p-3 rounded-lg`}>
          <Icon className="text-white text-2xl" />
        </div>
        <span className="text-green-600 text-sm font-medium">{stat.change}</span>
      </div>
      <h3 className="text-gray-600 text-sm font-medium mb-2">{stat.title}</h3>
      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
    </div>
  );
};

export default DashboardCard;
