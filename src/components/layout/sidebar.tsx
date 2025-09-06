'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SidebarItem } from '@/components/ui/sidebar-item'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: '📊'
  },
  {
    name: 'Employees',
    href: '/employees',
    icon: '👥'
  },
  {
    name: 'Attendance',
    href: '/attendance',
    icon: '⏰'
  },
  {
    name: 'Reports',
    href: '/reports',
    icon: '📈'
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: '⚙️'
  }
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!collapsed && (
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            HRM Dashboard
          </h1>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {navigation.map((item) => (
          <Link key={item.name} href={item.href}>
            <SidebarItem
              icon={<span className="text-lg">{item.icon}</span>}
              active={pathname === item.href}
            >
              {!collapsed && item.name}
            </SidebarItem>
          </Link>
        ))}
      </nav>

      {/* User Profile Section */}
      {!collapsed && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                Admin User
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                admin@hrm.com
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
