import { access } from 'node:fs/promises'

const required = ['index.html', 'styles.css', 'script.js']

for (const file of required) {
  await access(new URL(`./${file}`, import.meta.url))
}

console.log('ai-preview static site is ready')
