import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Mock employee data - replace with real data source
    const employees = [
      {
        id: '1',
        name: 'John Smith',
        email: 'john.smith@company.com',
        department: 'Engineering',
        position: 'Senior Developer',
        status: 'active',
        hireDate: '2023-01-15',
        salary: 85000,
        avatar: '/avatars/john.jpg'
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@company.com',
        department: 'Marketing',
        position: 'Marketing Manager',
        status: 'active',
        hireDate: '2022-08-10',
        salary: 72000,
        avatar: '/avatars/sarah.jpg'
      },
      {
        id: '3',
        name: 'Mike Davis',
        email: 'mike.davis@company.com',
        department: 'Sales',
        position: 'Sales Representative',
        status: 'active',
        hireDate: '2023-03-22',
        salary: 58000,
        avatar: '/avatars/mike.jpg'
      },
      {
        id: '4',
        name: 'Emily Chen',
        email: 'emily.chen@company.com',
        department: 'HR',
        position: 'HR Specialist',
        status: 'active',
        hireDate: '2021-11-05',
        salary: 65000,
        avatar: '/avatars/emily.jpg'
      },
      {
        id: '5',
        name: 'Robert Wilson',
        email: 'robert.wilson@company.com',
        department: 'Finance',
        position: 'Financial Analyst',
        status: 'active',
        hireDate: '2022-06-18',
        salary: 70000,
        avatar: '/avatars/robert.jpg'
      }
    ]

    return NextResponse.json(employees)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const employee = await request.json()
    
    // Mock creating employee - replace with real data persistence
    const newEmployee = {
      id: Date.now().toString(),
      ...employee,
      status: 'active',
      hireDate: new Date().toISOString().split('T')[0]
    }

    return NextResponse.json(newEmployee, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create employee' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const employee = await request.json()
    
    // Mock updating employee - replace with real data persistence
    console.log('Updating employee:', employee)

    return NextResponse.json(employee)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update employee' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Mock deleting employee - replace with real data persistence
    console.log('Deleting employee with ID:', id)

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete employee' },
      { status: 500 }
    )
  }
}
