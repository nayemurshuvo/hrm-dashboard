import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Employee {
  id: string
  name: string
  email: string
  department: string
  position: string
  status: 'active' | 'inactive'
  hireDate: string
  salary?: number
  avatar?: string
}

interface AttendanceRecord {
  id: string
  employeeName: string
  department: string
  checkIn: string | null
  checkOut: string | null
  status: 'present' | 'absent' | 'leave'
  date: string
  workHours: number
}

interface KpiData {
  totalEmployees: { value: number; change: number; changePercent: string }
  presentToday: { value: number; change: number; changePercent: string }
  onLeave: { value: number; change: number; changePercent: string }
  newHires: { value: number; change: number; changePercent: string }
  avgAttendanceRate: { value: number; change: number; changePercent: string }
}

interface ChartData {
  donutChart: { title: string; data: Array<{ name: string; value: number; color: string }> }
  barChart: { title: string; data: Array<{ month: string; attendance: number }> }
  lineChart: { title: string; data: Array<{ month: string; hires: number; terminations: number }> }
}

interface DataState {
  employees: Employee[]
  attendance: AttendanceRecord[]
  kpis: KpiData | null
  charts: ChartData | null
  loading: {
    employees: boolean
    attendance: boolean
    kpis: boolean
    charts: boolean
  }
  errors: {
    employees: string | null
    attendance: string | null
    kpis: string | null
    charts: string | null
  }
}

const initialState: DataState = {
  employees: [],
  attendance: [],
  kpis: null,
  charts: null,
  loading: {
    employees: false,
    attendance: false,
    kpis: false,
    charts: false,
  },
  errors: {
    employees: null,
    attendance: null,
    kpis: null,
    charts: null,
  },
}

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    // Employees
    setEmployeesLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.employees = action.payload
    },
    setEmployees: (state, action: PayloadAction<Employee[]>) => {
      state.employees = action.payload
      state.loading.employees = false
      state.errors.employees = null
    },
    setEmployeesError: (state, action: PayloadAction<string>) => {
      state.errors.employees = action.payload
      state.loading.employees = false
    },
    addEmployee: (state, action: PayloadAction<Employee>) => {
      state.employees.push(action.payload)
    },
    updateEmployee: (state, action: PayloadAction<Employee>) => {
      const index = state.employees.findIndex(emp => emp.id === action.payload.id)
      if (index !== -1) {
        state.employees[index] = action.payload
      }
    },
    removeEmployee: (state, action: PayloadAction<string>) => {
      state.employees = state.employees.filter(emp => emp.id !== action.payload)
    },

    // Attendance
    setAttendanceLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.attendance = action.payload
    },
    setAttendance: (state, action: PayloadAction<AttendanceRecord[]>) => {
      state.attendance = action.payload
      state.loading.attendance = false
      state.errors.attendance = null
    },
    setAttendanceError: (state, action: PayloadAction<string>) => {
      state.errors.attendance = action.payload
      state.loading.attendance = false
    },

    // KPIs
    setKpisLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.kpis = action.payload
    },
    setKpis: (state, action: PayloadAction<KpiData>) => {
      state.kpis = action.payload
      state.loading.kpis = false
      state.errors.kpis = null
    },
    setKpisError: (state, action: PayloadAction<string>) => {
      state.errors.kpis = action.payload
      state.loading.kpis = false
    },

    // Charts
    setChartsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.charts = action.payload
    },
    setCharts: (state, action: PayloadAction<ChartData>) => {
      state.charts = action.payload
      state.loading.charts = false
      state.errors.charts = null
    },
    setChartsError: (state, action: PayloadAction<string>) => {
      state.errors.charts = action.payload
      state.loading.charts = false
    },

    // Clear errors
    clearErrors: (state) => {
      state.errors = {
        employees: null,
        attendance: null,
        kpis: null,
        charts: null,
      }
    },
  },
})

export const {
  setEmployeesLoading,
  setEmployees,
  setEmployeesError,
  addEmployee,
  updateEmployee,
  removeEmployee,
  setAttendanceLoading,
  setAttendance,
  setAttendanceError,
  setKpisLoading,
  setKpis,
  setKpisError,
  setChartsLoading,
  setCharts,
  setChartsError,
  clearErrors,
} = dataSlice.actions

export default dataSlice.reducer
