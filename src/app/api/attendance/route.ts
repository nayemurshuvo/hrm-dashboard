import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Mock attendance data - replace with real data source
    const attendanceData = [
      {
        id: '1',
        employeeName: 'John Smith',
        department: 'Engineering',
        checkIn: '09:15',
        checkOut: '17:30',
        status: 'present',
        date: '2025-09-06',
        workHours: 8.25
      },
      {
        id: '2',
        employeeName: 'Sarah Johnson',
        department: 'Marketing',
        checkIn: '08:45',
        checkOut: '17:15',
        status: 'present',
        date: '2025-09-06',
        workHours: 8.5
      },
      {
        id: '3',
        employeeName: 'Mike Davis',
        department: 'Sales',
        checkIn: null,
        checkOut: null,
        status: 'absent',
        date: '2025-09-06',
        workHours: 0
      },
      {
        id: '4',
        employeeName: 'Emily Chen',
        department: 'HR',
        checkIn: '09:00',
        checkOut: null,
        status: 'present',
        date: '2025-09-06',
        workHours: 0
      },
      {
        id: '5',
        employeeName: 'Robert Wilson',
        department: 'Finance',
        checkIn: null,
        checkOut: null,
        status: 'leave',
        date: '2025-09-06',
        workHours: 0
      }
    ]

    return NextResponse.json(attendanceData)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch attendance data' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { employeeId, type } = await request.json()
    const now = new Date()
    const time = now.toTimeString().slice(0, 5)

    // Mock updating attendance - replace with real data persistence
    console.log(`Employee ${employeeId} ${type} at ${time}`)

    return NextResponse.json({
      success: true,
      message: `${type} recorded successfully`,
      time
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to record attendance' },
      { status: 500 }
    )
  }
}
