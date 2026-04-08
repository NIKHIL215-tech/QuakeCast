import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const shouldUseGithubPagesBase = process.env.GITHUB_ACTIONS === 'true'

// Keep the app deployable on both Vercel and GitHub Pages.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' && shouldUseGithubPagesBase ? '/QuakeCast/' : '/',
  build: {
    target: 'esnext',
  },
}))
