import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './ContextAPI/ContextShare'
import RouteGuard from './ContextAPI/RouteGuard'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>

  <GoogleOAuthProvider clientId="832436893811-d5t99l5k487389g9o7m44artfmfpb74r.apps.googleusercontent.com">
    
    <ContextShare>
<RouteGuard>
      <App />
</RouteGuard>
    </ContextShare>
  </GoogleOAuthProvider>

  </BrowserRouter>

  </StrictMode>,
)
