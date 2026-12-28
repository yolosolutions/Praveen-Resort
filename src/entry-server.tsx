import { prerender } from 'react-dom/static'
import App from './App'

export async function render() {
  const { prelude } = await prerender(<App />)
  return new Response(prelude).text()
}
