import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Mock chart data - replace with real data source
    const chartData = {
      donutChart: {
        title: 'Employee Distribution',
        data: [
          { name: 'Engineering', value: 89, color: '#3b82f6' },
          { name: 'Sales', value: 56, color: '#10b981' },
          { name: 'Marketing', value: 32, color: '#f59e0b' },
          { name: 'HR', value: 28, color: '#ef4444' },
          { name: 'Finance', value: 29, color: '#8b5cf6' }
        ]
      },
      barChart: {
        title: 'Monthly Attendance Trends',
        data: [
          { month: 'Jan', attendance: 92.5 },
          { month: 'Feb', attendance: 94.2 },
          { month: 'Mar', attendance: 91.8 },
          { month: 'Apr', attendance: 93.6 },
          { month: 'May', attendance: 95.1 },
          { month: 'Jun', attendance: 93.2 }
        ]
      },
      lineChart: {
        title: 'Hiring Trends',
        data: [
          { month: 'Jan', hires: 12, terminations: 3 },
          { month: 'Feb', hires: 15, terminations: 5 },
          { month: 'Mar', hires: 8, terminations: 2 },
          { month: 'Apr', hires: 18, terminations: 4 },
          { month: 'May', hires: 22, terminations: 6 },
          { month: 'Jun', hires: 14, terminations: 3 }
        ]
      }
    }

    return NextResponse.json(chartData)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch chart data' },
      { status: 500 }
    )
  }
}
