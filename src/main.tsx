import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProvider } from './app/providers/AppProvider.tsx'

console.log('PixelMeet frontend starting up')

createRoot(document.getElementById('root')!).render(
   <StrictMode>
      <AppProvider>
         <App />
      </AppProvider>
   </StrictMode>,
)
