'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface BarChartData {
  month: string
  attendance: number
}

export function BarChart() {
  const [data, setData] = useState<BarChartData[]>([])

  useEffect(() => {
    // Fetch chart data
    fetchChartData()
  }, [])

  const fetchChartData = async () => {
    try {
      const response = await fetch('/api/charts')
      if (response.ok) {
        const chartData = await response.json()
        setData(chartData.barChart.data)
      }
    } catch (error) {
      console.error('Error fetching chart data:', error)
    }
  }

  const maxAttendance = Math.max(...data.map(d => d.attendance))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Attendance Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex items-end justify-between gap-2 px-4">
          {data.map((item) => (
            <div key={item.month} className="flex flex-col items-center flex-1">
              <div 
                className="w-full bg-blue-500 rounded-t transition-all duration-500"
                style={{ 
                  height: `${(item.attendance / maxAttendance) * 200}px`,
                  minHeight: '4px'
                }}
              ></div>
              <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                {item.month}
              </div>
              <div className="text-xs font-medium text-gray-900 dark:text-white">
                {item.attendance}%
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Average attendance rate across months
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
