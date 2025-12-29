import { FiUsers, FiShoppingCart, FiTrendingUp, FiDollarSign } from 'react-icons/fi';
import DashboardCard from './DashboardCard';
import ChartCard from './ChartCard';

const Dashboard = () => {
  const stats = [
    {
      id: 1,
      title: 'Total Users',
      value: '1,245',
      icon: FiUsers,
      color: 'bg-blue-500',
      change: '+12.5%'
    },
    {
      id: 2,
      title: 'Total Products',
      value: '382',
      icon: FiShoppingCart,
      color: 'bg-purple-500',
      change: '+8.2%'
    },
    {
      id: 3,
      title: 'Revenue',
      value: '$45,231',
      icon: FiDollarSign,
      color: 'bg-green-500',
      change: '+23.1%'
    },
    {
      id: 4,
      title: 'Growth',
      value: '24.5%',
      icon: FiTrendingUp,
      color: 'bg-orange-500',
      change: '+4.3%'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Bienvenido a tu panel de control</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <DashboardCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Sales Overview" />
        <ChartCard title="User Activity" />
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">New order received</p>
                <p className="text-sm text-gray-500">2 hours ago</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Completed
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
