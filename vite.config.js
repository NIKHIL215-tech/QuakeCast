import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use the repository name as the production base path for GitHub Pages.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/QuakeCast/' : '/',
  build: {
    target: 'esnext',
  },
}))
