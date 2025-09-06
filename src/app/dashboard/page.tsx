'use client'

import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { KpiCard } from '@/components/dashboard/kpi-card'
import { DonutChart } from '@/components/dashboard/donut-chart'
import { BarChart } from '@/components/dashboard/bar-chart'
import { AttendanceTable } from '@/components/dashboard/attendance-table'

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <KpiCard title="Total Employees" value="234" change="+12%" />
              <KpiCard title="Present Today" value="218" change="+5%" />
              <KpiCard title="On Leave" value="16" change="-2%" />
              <KpiCard title="New Hires" value="8" change="+50%" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <DonutChart />
              <BarChart />
            </div>

            {/* Attendance Table */}
            <AttendanceTable />
          </div>
        </main>
      </div>
    </div>
  )
}
