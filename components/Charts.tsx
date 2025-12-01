import RevenueChart from "./charts/RevenueChart";
import WeeklySalesChart from "./charts/WeeklySalesChart";
import DeviceDistributionChart from "./charts/DeviceDistributionChart";
import PerformanceMetrics from "./charts/PerformanceMetrics";

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <RevenueChart />
      <WeeklySalesChart />
      <DeviceDistributionChart />
      <PerformanceMetrics />
    </div>
  );
}
