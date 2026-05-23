import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AdminRouter from './app/routes/AdminRoutes'
import UserRouter from './app/routes/UserRoutes'
import AppLayout from './shared/layout/route/AppLayout'
import { ErrorBoundary } from './shared/components/ErrorBoundary'

function App() {
   const router = createBrowserRouter([
      {
         element: <AppLayout />,
         children: [...AdminRouter, ...UserRouter],
      },
   ])

   return (
      <ErrorBoundary>
         <RouterProvider router={router} />
      </ErrorBoundary>
   )
}

export default App
