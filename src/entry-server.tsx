import { prerender } from 'react-dom/static'
import App from './App'

export { openQuestions } from './content/property'

export async function render() {
  const { prelude } = await prerender(<App />)
  return new Response(prelude).text()
}
