import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Mock KPI data - replace with real data source
    const kpiData = {
      totalEmployees: {
        value: 234,
        change: 12,
        changePercent: '+5.1%'
      },
      presentToday: {
        value: 218,
        change: 8,
        changePercent: '+3.8%'
      },
      onLeave: {
        value: 16,
        change: -2,
        changePercent: '-11.1%'
      },
      newHires: {
        value: 8,
        change: 4,
        changePercent: '+100%'
      },
      avgAttendanceRate: {
        value: 93.2,
        change: 1.5,
        changePercent: '+1.6%'
      }
    }

    return NextResponse.json(kpiData)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch KPI data' },
      { status: 500 }
    )
  }
}
