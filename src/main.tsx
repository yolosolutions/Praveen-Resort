import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

const root = document.getElementById('root')!
// Published pages arrive with their HTML already written. In development the root is empty.
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
