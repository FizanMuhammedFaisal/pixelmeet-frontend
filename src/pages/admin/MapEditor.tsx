import Editor from '@/features/mapEditor/components/Editor'
import { ErrorBoundary } from '@/shared/components/ErrorBoundary'

function AdminMapEditor() {
   return (
      <ErrorBoundary
         title="The map editor crashed"
         description="Something went wrong inside the editor. You can retry, or head back to your maps."
      >
         <Editor />
      </ErrorBoundary>
   )
}

export default AdminMapEditor
