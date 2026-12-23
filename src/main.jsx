import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter } from "react-router";

import App from '@/app/App.jsx'

// Apply themes and global styles
import '@/styles/main.scss'

/*
  Display the app component through the router
  We are using React Router in Declarative mode
*/
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)