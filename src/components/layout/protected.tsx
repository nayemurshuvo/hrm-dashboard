'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface ProtectedProps {
  children: React.ReactNode
}

export function Protected({ children }: ProtectedProps) {
  const router = useRouter()

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      // In a real app, check for valid JWT token or session
      const authToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('auth-token='))

      if (!authToken) {
        router.push('/login')
        return
      }
    }

    checkAuth()
  }, [router])

  return <>{children}</>
}
