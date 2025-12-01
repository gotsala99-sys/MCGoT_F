import { useState } from 'react';
import { Eye, MoreVertical, ArrowUpDown } from 'lucide-react';
import { DataRecord } from '../types/data';
import { statusConfig } from '../constants/status';
import { mockData } from '../constants/data';

interface DataComparisonTableProps {
  statusFilter: string;
  searchQuery: string;
}

export function DataComparisonTable({ statusFilter, searchQuery }: DataComparisonTableProps) {
  const [selectedRecord, setSelectedRecord] = useState<DataRecord | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter data
  const filteredData = mockData.filter((record) => {
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesSearch = searchQuery === '' ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.sourceData.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Table Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-900">รายการข้อมูล</h3>
            <p className="text-gray-600">ทั้งหมด {filteredData.length} รายการ</p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">
                  <div className="flex items-center space-x-1">
                    <span>ID</span>
                    <ArrowUpDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-gray-600">ข้อมูลจาก List</th>
                <th className="px-6 py-3 text-left text-gray-600">ข้อมูลที่ได้รับ</th>
                <th className="px-6 py-3 text-left text-gray-600">สถานะ</th>
                <th className="px-6 py-3 text-left text-gray-600">
                  <div className="flex items-center space-x-1">
                    <span>เวลา</span>
                    <ArrowUpDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-6 py-3 text-center text-gray-600">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedData.map((record) => {
                const config = statusConfig[record.status];
                const StatusIcon = config.icon;

                return (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-blue-600">{record.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <p className="text-gray-900 truncate">{record.sourceData}</p>
                        <p className="text-gray-500 truncate">{record.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <p className={`truncate ${record.status === 'matched' ? 'text-gray-900' : record.status === 'pending' ? 'text-gray-400 italic' : 'text-gray-900'}`}>
                          {record.receivedData}
                        </p>
                        {record.difference && (
                          <p className="text-red-600 truncate">{record.difference}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full ${config.dotColor} animate-pulse`}></span>
                        <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full border ${config.className}`}>
                          <StatusIcon className="w-4 h-4" />
                          <span>{config.label}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {record.timestamp}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => setSelectedRecord(record)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="ดูรายละเอียด"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <p className="text-gray-600">
            แสดง {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredData.length)} จาก {filteredData.length} รายการ
          </p>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ก่อนหน้า
            </button>
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-lg transition-colors ${currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ถัดไป
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-gray-900">รายละเอียดข้อมูล</h3>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Status Badge */}
              <div className="flex items-center justify-center">
                <span className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full border-2 ${statusConfig[selectedRecord.status].className}`}>
                  {(() => {
                    const StatusIcon = statusConfig[selectedRecord.status].icon;
                    return <StatusIcon className="w-6 h-6" />;
                  })()}
                  <span>{statusConfig[selectedRecord.status].label}</span>
                </span>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <label className="text-gray-600">ID:</label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg mt-1">{selectedRecord.id}</p>
                </div>

                <div>
                  <label className="text-gray-600">คำอธิบาย:</label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg mt-1">{selectedRecord.description}</p>
                </div>

                <div>
                  <label className="text-gray-600">ข้อมูลจาก List:</label>
                  <p className="text-gray-900 bg-blue-50 p-3 rounded-lg mt-1 border border-blue-200">{selectedRecord.sourceData}</p>
                </div>

                <div>
                  <label className="text-gray-600">ข้อมูลที่ได้รับ:</label>
                  <p className={`p-3 rounded-lg mt-1 border ${selectedRecord.status === 'matched'
                      ? 'text-gray-900 bg-green-50 border-green-200'
                      : selectedRecord.status === 'pending'
                        ? 'text-gray-400 bg-gray-50 border-gray-200'
                        : 'text-gray-900 bg-red-50 border-red-200'
                    }`}>
                    {selectedRecord.receivedData}
                  </p>
                </div>

                {selectedRecord.difference && (
                  <div>
                    <label className="text-gray-600">ความแตกต่าง:</label>
                    <p className="text-red-700 bg-red-50 p-3 rounded-lg mt-1 border border-red-200">{selectedRecord.difference}</p>
                  </div>
                )}

                <div>
                  <label className="text-gray-600">เวลาที่บันทึก:</label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg mt-1">{selectedRecord.timestamp}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                  ตรวจสอบอีกครั้ง
                </button>
                <button className="flex-1 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  ส่งออกรายงาน
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
