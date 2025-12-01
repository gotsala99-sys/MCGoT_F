export default function PerformanceMetrics() {
    return (
        <div className="rounded-xl border p-6 bg-white dark:bg-[#111] dark:border-gray-700">
            <h3 className="mb-4">Performance Metrics</h3>
            <div className="space-y-4">
                {[
                    { label: 'Conversion Rate', value: '3.24%', progress: 65 },
                    { label: 'Bounce Rate', value: '42.3%', progress: 42 },
                    { label: 'Avg. Session', value: '2m 34s', progress: 78 },
                    { label: 'Customer Satisfaction', value: '94%', progress: 94 },
                ].map((metric) => (
                    <div key={metric.label}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600 dark:text-gray-300">{metric.label}</span>
                            <span className="text-gray-900 dark:text-gray-100">{metric.value}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                                style={{ width: `${metric.progress}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
