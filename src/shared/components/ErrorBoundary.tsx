import { Component, type ErrorInfo, type ReactNode } from 'react'
import { ErrorState } from '@/components/ui/error-state'

interface ErrorBoundaryProps {
   children: ReactNode
   title?: string
   description?: string
   actionLabel?: string
   fallback?: (args: { error: Error; reset: () => void }) => ReactNode
   onError?: (error: Error, info: ErrorInfo) => void
}

interface ErrorBoundaryState {
   error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
   state: ErrorBoundaryState = { error: null }

   static getDerivedStateFromError(error: Error): ErrorBoundaryState {
      return { error }
   }

   componentDidCatch(error: Error, info: ErrorInfo): void {
      this.props.onError?.(error, info)
      console.error('[ErrorBoundary] caught', error, info)
   }

   reset = (): void => {
      this.setState({ error: null })
   }

   render(): ReactNode {
      const { error } = this.state
      if (!error) return this.props.children

      if (this.props.fallback) {
         return this.props.fallback({ error, reset: this.reset })
      }

      return (
         <div className="flex min-h-[60vh] w-full flex-col">
            <ErrorState
               title={this.props.title ?? 'Something went wrong'}
               description={
                  this.props.description ??
                  error.message ??
                  'An unexpected error occurred. Please try again.'
               }
               actionLabel={this.props.actionLabel ?? 'Try again'}
               onRetry={this.reset}
            />
         </div>
      )
   }
}
