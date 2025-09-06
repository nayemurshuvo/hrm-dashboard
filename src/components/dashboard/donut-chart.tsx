'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface ChartData {
  name: string
  value: number
  color: string
}

export function DonutChart() {
  const [data, setData] = useState<ChartData[]>([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    // Fetch chart data
    fetchChartData()
  }, [])

  const fetchChartData = async () => {
    try {
      const response = await fetch('/api/charts')
      if (response.ok) {
        const chartData = await response.json()
        const donutData = chartData.donutChart.data
        setData(donutData)
        setTotal(donutData.reduce((sum: number, item: ChartData) => sum + item.value, 0))
      }
    } catch (error) {
      console.error('Error fetching chart data:', error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Employee Distribution by Department</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center">
          {/* Simple representation - in a real app, you'd use a charting library */}
          <div className="relative w-48 h-48">
            <div className="absolute inset-0 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            <div className="absolute inset-4 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {total}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Total
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-6 space-y-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {item.name}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
