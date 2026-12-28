import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { rememberEarlyAnswers } from './enquiry/enquiry'
import './styles/index.css'

const root = document.getElementById('root')!
// Published pages arrive with their HTML already written. In development the root is empty.
if (root.firstElementChild) {
  rememberEarlyAnswers(root)
  hydrateRoot(root, <App />)
} else createRoot(root).render(<App />)
