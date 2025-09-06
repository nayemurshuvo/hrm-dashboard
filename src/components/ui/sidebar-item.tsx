import * as React from "react"
import { cn } from "@/lib/utils"

interface SidebarItemProps {
  icon?: React.ReactNode
  children: React.ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}

const SidebarItem = React.forwardRef<HTMLButtonElement, SidebarItemProps>(
  ({ icon, children, active, onClick, className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        onClick={onClick}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors",
          "hover:bg-gray-100 dark:hover:bg-gray-700",
          active && "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300",
          className
        )}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <span className="truncate">{children}</span>
      </button>
    )
  }
)
SidebarItem.displayName = "SidebarItem"

export { SidebarItem }
