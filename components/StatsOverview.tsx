import { CheckCircle2, XCircle, Clock, AlertTriangle, Calendar, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { StatsOverviewProps } from '../types/stats';
import { timeFilterOptions, statsData } from '../constants/filters';

export function StatsOverview({ timeFilter, setTimeFilter }: StatsOverviewProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('00:00');
  const [endTime, setEndTime] = useState('23:59');

  const currentStats = statsData[timeFilter] || statsData.all;
  const selectedOption = timeFilterOptions.find(opt => opt.value === timeFilter);

  const stats = [
    {
      title: 'ข้อมูลตรงกัน',
      value: currentStats.matched.toString(),
      percentage: `${Math.round((currentStats.matched / currentStats.total) * 100)}%`,
      icon: CheckCircle2,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      title: 'ข้อมูลไม่ตรงกัน',
      value: currentStats.unmatched.toString(),
      percentage: `${Math.round((currentStats.unmatched / currentStats.total) * 100)}%`,
      icon: XCircle,
      color: 'red',
      bgColor: 'bg-red-50',
      iconColor: 'bg-red-500',
      textColor: 'text-red-600',
    },
    {
      title: 'รอตรวจสอบ',
      value: currentStats.pending.toString(),
      percentage: `${Math.round((currentStats.pending / currentStats.total) * 100)}%`,
      icon: Clock,
      color: 'yellow',
      bgColor: 'bg-yellow-50',
      iconColor: 'bg-yellow-500',
      textColor: 'text-yellow-600',
    },
    {
      title: 'มีปัญหา',
      value: currentStats.error.toString(),
      percentage: `${Math.round((currentStats.error / currentStats.total) * 100)}%`,
      icon: AlertTriangle,
      color: 'orange',
      bgColor: 'bg-orange-50',
      iconColor: 'bg-orange-500',
      textColor: 'text-orange-600',
    },
  ];

  const handleTimeFilterChange = (value: string) => {
    setTimeFilter(value);
    setShowDropdown(false);
    if (value === 'custom') {
      setShowDatePicker(true);
    } else {
      setShowDatePicker(false);
    }
  };

  const handleApplyCustomDate = () => {
    if (startDate && endDate && startTime && endTime) {
      setShowDatePicker(false);
      // Here you would normally fetch data for the custom date range
      console.log(`Start: ${startDate} ${startTime}, End: ${endDate} ${endTime}`);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with Time Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-gray-900">สถิติการตรวจสอบข้อมูล</h2>
          <p className="text-gray-500">ภาพรวมข้อมูลการตรวจสอบ</p>
        </div>

        {/* Time Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors min-w-[200px] justify-between"
          >
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">{selectedOption?.label}</span>
            </div>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </button>

          {/* Dropdown Menu */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
              {timeFilterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleTimeFilterChange(option.value)}
                  className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${timeFilter === option.value ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                    }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Custom Date Picker */}
      {showDatePicker && (
        <div className="bg-white border border-blue-200 rounded-xl p-6">
          <h3 className="text-gray-900 mb-4">กำหนดช่วงเวลา</h3>
          <div className="space-y-4">
            {/* Start Date & Time */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-gray-600 mb-2">วันที่เริ่มต้น</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex-1">
                <label className="block text-gray-600 mb-2">เวลาเริ่มต้น</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* End Date & Time */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-gray-600 mb-2">วันที่สิ้นสุด</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex-1">
                <label className="block text-gray-600 mb-2">เวลาสิ้นสุด</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Apply Button */}
            <div className="flex justify-end">
              <button
                onClick={handleApplyCustomDate}
                disabled={!startDate || !endDate}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                ใช้งาน
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid - All in one row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Records Card */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex flex-col justify-between h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            <div>
              <p className="text-blue-100 mb-1">ข้อมูลทั้งหมด</p>
              <h3 className="text-white">{currentStats.total.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        {/* Other Stats Cards */}
        {stats.map((stat) => (
          <div key={stat.title} className={`${stat.bgColor} rounded-xl p-6 border-2 border-${stat.color}-200 hover:shadow-lg transition-shadow`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.iconColor} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`${stat.textColor} px-3 py-1 rounded-full bg-white`}>
                {stat.percentage}
              </span>
            </div>
            <p className="text-gray-600 mb-1">{stat.title}</p>
            <h3 className="text-gray-900">{stat.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}