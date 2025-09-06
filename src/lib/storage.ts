// Simple storage utilities for local storage management

export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error)
      return null
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error)
    }
  },

  remove: (key: string): void => {
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error removing from localStorage key "${key}":`, error)
    }
  },

  clear: (): void => {
    try {
      window.localStorage.clear()
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  },

  // Session storage methods
  session: {
    get: <T>(key: string): T | null => {
      try {
        const item = window.sessionStorage.getItem(key)
        return item ? JSON.parse(item) : null
      } catch (error) {
        console.error(`Error reading from sessionStorage key "${key}":`, error)
        return null
      }
    },

    set: <T>(key: string, value: T): void => {
      try {
        window.sessionStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error(`Error writing to sessionStorage key "${key}":`, error)
      }
    },

    remove: (key: string): void => {
      try {
        window.sessionStorage.removeItem(key)
      } catch (error) {
        console.error(`Error removing from sessionStorage key "${key}":`, error)
      }
    },

    clear: (): void => {
      try {
        window.sessionStorage.clear()
      } catch (error) {
        console.error('Error clearing sessionStorage:', error)
      }
    },
  },
}

// Key constants to avoid typos
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PREFERENCES: 'user_preferences',
  THEME: 'theme',
  SIDEBAR_STATE: 'sidebar_collapsed',
  RECENT_SEARCHES: 'recent_searches',
} as const
