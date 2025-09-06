import { Button } from '@/components/ui/button'

interface ErrorProps {
  title?: string
  description?: string
  onRetry?: () => void
  showRetry?: boolean
}

export function Error({ 
  title = "Something went wrong", 
  description = "An error occurred while loading the data. Please try again.",
  onRetry,
  showRetry = true
}: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-4xl mb-4 text-red-500">⚠️</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-4 max-w-sm">
        {description}
      </p>
      {showRetry && onRetry && (
        <Button onClick={onRetry} variant="outline">
          Try Again
        </Button>
      )}
    </div>
  )
}
