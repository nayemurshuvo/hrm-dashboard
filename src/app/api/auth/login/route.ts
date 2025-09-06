import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Mock authentication - replace with real authentication
    if (email === 'admin@hrm.com' && password === 'admin123') {
      // Set session cookie or JWT token here
      const response = NextResponse.json(
        { success: true, message: 'Login successful' },
        { status: 200 }
      )

      // Set HTTP-only cookie for session
      response.cookies.set('auth-token', 'mock-jwt-token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60, // 24 hours
      })

      return response
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
