interface EmptyProps {
  title?: string
  description?: string
  action?: React.ReactNode
  icon?: React.ReactNode
}

export function Empty({ 
  title = "No data found", 
  description = "There are no items to display.", 
  action,
  icon = '📄'
}: EmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-4 max-w-sm">
        {description}
      </p>
      {action && action}
    </div>
  )
}
