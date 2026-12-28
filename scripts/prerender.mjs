// Writes the finished HTML into dist/index.html so the page is complete before any script runs.
import { readFile, writeFile, rm } from 'node:fs/promises'
const { render, openQuestions } = await import('../.ssr/entry-server.js')
const html = await render()
const page = await readFile('dist/index.html', 'utf8')
if (!page.includes('<!--app-->')) throw new Error('index.html is missing its app placeholder')
// React hoists preload links to the front of its output. They belong in the head.
const hoisted = []
const body = html.replace(/<link rel="preload"[^>]*>/g, (m) => (hoisted.push(m), ''))
await writeFile('dist/index.html', page.replace('<!--app-->', () => body))
await rm('.ssr', { recursive: true, force: true })
const open = openQuestions()
if (open.length) console.log(`${open.length} facts still to be confirmed by the client: ${open.join(', ')}`)
console.log(`prerendered ${(body.length / 1024).toFixed(1)} KB of HTML`)
