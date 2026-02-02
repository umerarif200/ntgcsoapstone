import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'

// Polyfill or helper to replace crypto.hash usage
function hash(input: string) {
  return createHash('sha256').update(input).digest('hex')
}

export default defineConfig({
  plugins: [react()],
  define: {
    __HASH__: JSON.stringify(hash('ntgc')), // example usage
  }
})
