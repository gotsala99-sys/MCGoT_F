import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import { BarData } from "../../types/charts";

const barData: BarData[] = [
    { name: 'Mon', sales: 65 },
    { name: 'Tue', sales: 59 },
    { name: 'Wed', sales: 80 },
    { name: 'Thu', sales: 81 },
    { name: 'Fri', sales: 56 },
    { name: 'Sat', sales: 55 },
    { name: 'Sun', sales: 40 },
];

export default function WeeklySalesChart() {
    return (
        <div className="rounded-xl border p-6 bg-white dark:bg-[#111] dark:border-gray-700">
            <h3 className="mb-4">Weekly Sales</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#cccccc22" />
                    <XAxis dataKey="name" stroke="var(--foreground)" />
                    <YAxis stroke="var(--foreground)" />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--background)',
                            border: '1px solid #ccc',
                            borderRadius: '8px'
                        }}
                        labelStyle={{ color: 'var(--foreground)' }}
                        itemStyle={{ color: 'var(--foreground)' }}
                    />
                    <Bar dataKey="sales" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
