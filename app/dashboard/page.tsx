'use client';

import { useState } from 'react';
import { Header } from '../../components/Header';
import { StatsOverview } from '../../components/StatsOverview';
import Charts from '../../components/Charts';
import { DataComparisonTable } from '../../components/DataComparisonTable';
import { FilterPanel } from '../../components/FilterPanel';

export default function App() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<string>('all');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Page Title */}
          <div>
            <h1 className="mb-2">ระบบตรวจสอบข้อมูล</h1>
            <p className="text-gray-600">เปรียบเทียบและตรวจสอบความถูกต้องของข้อมูลระหว่างรายการต้นทางและปลายทาง</p>
          </div>

          {/* Stats Overview */}
          <StatsOverview timeFilter={timeFilter} setTimeFilter={setTimeFilter} />

          {/* Charts Section */}
          <Charts />

          {/* Filter Panel */}
          <FilterPanel
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          {/* Data Comparison Table */}
          <DataComparisonTable
            statusFilter={statusFilter}
            searchQuery={searchQuery}
          />
        </div>
      </main>
    </div>
  );
}