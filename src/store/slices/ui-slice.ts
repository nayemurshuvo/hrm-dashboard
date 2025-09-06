import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  theme: 'light' | 'dark' | 'system'
  sidebarCollapsed: boolean
  searchQuery: string
  notifications: Array<{
    id: string
    title: string
    message: string
    type: 'info' | 'success' | 'warning' | 'error'
    timestamp: string
    read: boolean
  }>
  modals: {
    addEmployee: boolean
    editEmployee: boolean
    confirmDelete: boolean
  }
  loading: {
    global: boolean
  }
  filters: {
    employees: {
      department: string
      status: string
      searchTerm: string
    }
    attendance: {
      date: string
      department: string
      status: string
    }
  }
}

const initialState: UiState = {
  theme: 'system',
  sidebarCollapsed: false,
  searchQuery: '',
  notifications: [],
  modals: {
    addEmployee: false,
    editEmployee: false,
    confirmDelete: false,
  },
  loading: {
    global: false,
  },
  filters: {
    employees: {
      department: '',
      status: '',
      searchTerm: '',
    },
    attendance: {
      date: '',
      department: '',
      status: '',
    },
  },
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'system'>) => {
      state.theme = action.payload
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    
    // Notifications
    addNotification: (state, action: PayloadAction<Omit<UiState['notifications'][0], 'id' | 'timestamp' | 'read'>>) => {
      const notification = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        read: false,
      }
      state.notifications.unshift(notification)
    },
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload)
      if (notification) {
        notification.read = true
      }
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
    clearAllNotifications: (state) => {
      state.notifications = []
    },

    // Modals
    setModalOpen: (state, action: PayloadAction<{ modal: keyof UiState['modals']; open: boolean }>) => {
      state.modals[action.payload.modal] = action.payload.open
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(key => {
        state.modals[key as keyof UiState['modals']] = false
      })
    },

    // Loading
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.global = action.payload
    },

    // Filters
    setEmployeeFilters: (state, action: PayloadAction<Partial<UiState['filters']['employees']>>) => {
      state.filters.employees = { ...state.filters.employees, ...action.payload }
    },
    setAttendanceFilters: (state, action: PayloadAction<Partial<UiState['filters']['attendance']>>) => {
      state.filters.attendance = { ...state.filters.attendance, ...action.payload }
    },
    clearEmployeeFilters: (state) => {
      state.filters.employees = {
        department: '',
        status: '',
        searchTerm: '',
      }
    },
    clearAttendanceFilters: (state) => {
      state.filters.attendance = {
        date: '',
        department: '',
        status: '',
      }
    },
  },
})

export const {
  setTheme,
  setSidebarCollapsed,
  toggleSidebar,
  setSearchQuery,
  addNotification,
  markNotificationRead,
  removeNotification,
  clearAllNotifications,
  setModalOpen,
  closeAllModals,
  setGlobalLoading,
  setEmployeeFilters,
  setAttendanceFilters,
  clearEmployeeFilters,
  clearAttendanceFilters,
} = uiSlice.actions

export default uiSlice.reducer
