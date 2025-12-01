import { MoreVertical } from 'lucide-react';
import { activities, statusConfig } from '../constants/activity';

export function RecentActivity() {
  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3>Recent Activity</h3>
        <button className="text-blue-600 hover:text-blue-700">View all</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-gray-600">User</th>
              <th className="px-6 py-3 text-left text-gray-600">Action</th>
              <th className="px-6 py-3 text-left text-gray-600">Order</th>
              <th className="px-6 py-3 text-left text-gray-600">Amount</th>
              <th className="px-6 py-3 text-left text-gray-600">Status</th>
              <th className="px-6 py-3 text-left text-gray-600">Time</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {activities.map((activity) => {
              const StatusIcon = statusConfig[activity.status].icon;
              const statusClass = statusConfig[activity.status].class;
              const statusLabel = statusConfig[activity.status].label;

              return (
                <tr key={activity.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white">
                        {activity.user.charAt(0)}
                      </div>
                      <span className="text-gray-900">{activity.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{activity.action}</td>
                  <td className="px-6 py-4 text-gray-900">{activity.orderNumber}</td>
                  <td className="px-6 py-4 text-gray-900">{activity.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full ${statusClass}`}>
                      <StatusIcon className="w-4 h-4" />
                      <span>{statusLabel}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{activity.time}</td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <MoreVertical className="w-5 h-5 text-gray-400" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
