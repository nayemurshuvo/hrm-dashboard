import { useSelector, TypedUseSelectorHook } from 'react-redux'
import { RootState } from './redux'

// Typed selector hook
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// Auth selectors
export const selectAuth = (state: RootState) => state.auth
export const selectUser = (state: RootState) => state.auth.user
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated
export const selectAuthLoading = (state: RootState) => state.auth.loading
export const selectAuthError = (state: RootState) => state.auth.error

// Data selectors
export const selectEmployees = (state: RootState) => state.data.employees
export const selectAttendance = (state: RootState) => state.data.attendance
export const selectKpis = (state: RootState) => state.data.kpis
export const selectCharts = (state: RootState) => state.data.charts

export const selectDataLoading = (state: RootState) => state.data.loading
export const selectDataErrors = (state: RootState) => state.data.errors

export const selectEmployeesLoading = (state: RootState) => state.data.loading.employees
export const selectAttendanceLoading = (state: RootState) => state.data.loading.attendance
export const selectKpisLoading = (state: RootState) => state.data.loading.kpis
export const selectChartsLoading = (state: RootState) => state.data.loading.charts

// UI selectors
export const selectTheme = (state: RootState) => state.ui.theme
export const selectSidebarCollapsed = (state: RootState) => state.ui.sidebarCollapsed
export const selectSearchQuery = (state: RootState) => state.ui.searchQuery
export const selectNotifications = (state: RootState) => state.ui.notifications
export const selectUnreadNotifications = (state: RootState) => 
  state.ui.notifications.filter(n => !n.read)

export const selectModals = (state: RootState) => state.ui.modals
export const selectGlobalLoading = (state: RootState) => state.ui.loading.global

export const selectEmployeeFilters = (state: RootState) => state.ui.filters.employees
export const selectAttendanceFilters = (state: RootState) => state.ui.filters.attendance

// Computed selectors
export const selectFilteredEmployees = (state: RootState) => {
  const employees = state.data.employees
  const filters = state.ui.filters.employees

  return employees.filter((employee) => {
    const matchesDepartment = !filters.department || employee.department === filters.department
    const matchesStatus = !filters.status || employee.status === filters.status
    const matchesSearch = !filters.searchTerm || 
      employee.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(filters.searchTerm.toLowerCase())

    return matchesDepartment && matchesStatus && matchesSearch
  })
}
