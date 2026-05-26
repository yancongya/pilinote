import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './theme/context/ThemeProvider'
import './index.css'

const isDesktopRuntime =
  typeof window !== 'undefined' &&
  typeof window.__PILINOTE_RUNTIME__ !== 'undefined'

const Router = isDesktopRuntime ? HashRouter : BrowserRouter

ReactDOM.createRoot(document.getElementById('root')!).render(
  <Router>
    <ThemeProvider>
      <div className="app">
        <App />
      </div>
    </ThemeProvider>
  </Router>,
)
