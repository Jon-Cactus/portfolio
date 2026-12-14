import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Styles load in this order: Bootstrap first, then your theme and layout,
// which change Bootstrap's defaults
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/theme.css'
import './styles/main.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
