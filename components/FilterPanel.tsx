import { Search, Filter } from 'lucide-react';

interface FilterPanelProps {
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const statusOptions = [
  { value: 'all', label: 'ทั้งหมด', count: 1091 },
  { value: 'matched', label: 'ตรงกัน', count: 847, color: 'green' },
  { value: 'unmatched', label: 'ไม่ตรงกัน', count: 123, color: 'red' },
  { value: 'pending', label: 'รอตรวจสอบ', count: 89, color: 'yellow' },
  { value: 'error', label: 'มีปัญหา', count: 32, color: 'orange' },
];

export function FilterPanel({ statusFilter, setStatusFilter, searchQuery, setSearchQuery }: FilterPanelProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="ค้นหาด้วย ID, ชื่อ, หรือข้อมูล..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0">
          <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap
                ${statusFilter === option.value
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              <span>{option.label}</span>
              <span className={`
                px-2 py-0.5 rounded-full
                ${statusFilter === option.value
                  ? 'bg-white text-blue-600'
                  : 'bg-white text-gray-600'
                }
              `}>
                {option.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
