import "@fontsource-variable/space-grotesk"
import "@fontsource-variable/manrope"
import "@fontsource-variable/jetbrains-mono"
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './jelly.css'
import './genz.css'
import './v5.css'
import './v6.css'
import './v7.css'
import './v8.css'
import './v9.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
