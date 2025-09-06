# HR Management Dashboard

A modern HR management dashboard built with Next.js, TypeScript, and Redux Toolkit.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout with theme provider
│   ├── page.tsx                   # Home page (redirects to login)
│   ├── globals.css                # Global styles
│   ├── login/page.tsx            # Login page
│   ├── dashboard/page.tsx        # Main dashboard
│   ├── employees/page.tsx        # Employee management (bonus)
│   └── api/                      # API routes
│       ├── auth/login/route.ts   # Authentication endpoint
│       ├── kpis/route.ts         # KPI data endpoint
│       ├── charts/route.ts       # Chart data endpoint
│       ├── attendance/route.ts   # Attendance data endpoint
│       └── employees/route.ts    # Employee CRUD endpoints
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   ├── modal.tsx
│   │   └── sidebar-item.tsx
│   ├── layout/                   # Layout components
│   │   ├── sidebar.tsx           # Application sidebar
│   │   ├── topbar.tsx           # Top navigation bar
│   │   └── protected.tsx        # Protected route wrapper
│   ├── dashboard/                # Dashboard-specific components
│   │   ├── kpi-card.tsx         # KPI display cards
│   │   ├── donut-chart.tsx      # Donut chart component
│   │   ├── bar-chart.tsx        # Bar chart component
│   │   └── attendance-table.tsx  # Attendance data table
│   ├── shared/                   # Shared components
│   │   ├── avatar.tsx           # User avatar component
│   │   ├── search-input.tsx     # Search input with clear
│   │   ├── empty.tsx            # Empty state component
│   │   ├── error.tsx            # Error state component
│   │   └── loader.tsx           # Loading spinner
│   └── theme-toggle.tsx         # Dark/light mode toggle
├── lib/
│   ├── utils.ts                 # Utility functions
│   ├── redux.ts                 # Redux store configuration
│   ├── selectors.ts             # Redux selectors
│   └── storage.ts               # Local storage utilities
└── store/
    └── slices/                  # Redux slices
        ├── auth-slice.ts        # Authentication state
        ├── data-slice.ts        # Application data state
        └── ui-slice.ts          # UI state management
```

## Features

- **Authentication**: Login system with mock authentication
- **Dashboard**: KPI cards, charts, and attendance overview
- **Employee Management**: CRUD operations for employee data
- **Responsive Design**: Mobile-friendly interface
- **Dark Mode**: Toggle between light and dark themes
- **State Management**: Redux Toolkit for state management
- **TypeScript**: Full type safety throughout the application

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Default Login Credentials

- **Email**: admin@hrm.com
- **Password**: admin123

## API Endpoints

- `POST /api/auth/login` - User authentication
- `GET /api/kpis` - KPI data
- `GET /api/charts` - Chart data
- `GET /api/attendance` - Attendance records
- `GET /api/employees` - Employee list
- `POST /api/employees` - Create employee
- `PUT /api/employees` - Update employee
- `DELETE /api/employees` - Delete employee

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components
- **Lucide React** - Icons

## Project Structure Explanation

### `/src/app/`
Contains all route pages and API endpoints following Next.js 13+ App Router structure.

### `/src/components/`
Organized into logical folders:
- **ui/**: Reusable, generic UI components
- **layout/**: Application shell components
- **dashboard/**: Page-specific dashboard components  
- **shared/**: Common components used across pages

### `/src/lib/`
Utility functions and configurations:
- **redux.ts**: Store setup and provider
- **selectors.ts**: Redux state selectors
- **storage.ts**: Local storage helpers

### `/src/store/slices/`
Redux slices for different concerns:
- **auth-slice.ts**: User authentication state
- **data-slice.ts**: Application data (employees, attendance, etc.)
- **ui-slice.ts**: UI state (theme, modals, filters)

This structure promotes:
- **Separation of concerns**
- **Reusability**
- **Maintainability**
- **Type safety**
- **Scalability**
