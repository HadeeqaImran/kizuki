import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const proxy = {
  '/api/auth/': {
    target: `http://127.0.0.1:${process.env.PORT || 3001}`,
    changeOrigin: false,
    xfwd: true,
  },
}

export default defineConfig({
  plugins: [react()],
  server: {
    proxy,
    // Keep the server's account database outside Vite's public file scope.
    fs: {
      allow: [
        fileURLToPath(new URL('./', import.meta.url)),
        fileURLToPath(new URL('../../node_modules/', import.meta.url)),
      ],
      // Workspaces also appear under node_modules as symlinks.
      deny: [
        '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        '**/backend/data/**', '**/*.sqlite*', '**/*.db*',
      ],
    },
  },
  preview: { proxy },
})
