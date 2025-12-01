import { TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign, Activity } from 'lucide-react';

const stats = [
  {
    title: 'Total Revenue',
    value: '$45,231',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'blue',
  },
  {
    title: 'Total Users',
    value: '8,492',
    change: '+8.2%',
    trend: 'up',
    icon: Users,
    color: 'green',
  },
  {
    title: 'Total Orders',
    value: '1,234',
    change: '-3.1%',
    trend: 'down',
    icon: ShoppingCart,
    color: 'purple',
  },
  {
    title: 'Active Sessions',
    value: '573',
    change: '+15.3%',
    trend: 'up',
    icon: Activity,
    color: 'orange',
  },
];

const colorClasses = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
};

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.title} className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`${colorClasses[stat.color as keyof typeof colorClasses]} w-12 h-12 rounded-lg flex items-center justify-center`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className={`flex items-center space-x-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {stat.trend === 'up' ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{stat.change}</span>
            </div>
          </div>
          <h3 className="text-gray-600 mb-1">{stat.title}</h3>
          <p className="text-gray-900">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
