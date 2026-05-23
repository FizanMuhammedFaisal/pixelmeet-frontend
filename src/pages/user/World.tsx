import WorldApp from '@/features/game/world/components/App'
import { ErrorBoundary } from '@/shared/components/ErrorBoundary'

function WorldPage() {
   return (
      <ErrorBoundary
         title="The world crashed"
         description="Something went wrong in the game world. Try again, or refresh the page."
      >
         <WorldApp />
      </ErrorBoundary>
   )
}

export default WorldPage
