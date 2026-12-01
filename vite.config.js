import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/backend': {
          target: env.SERVER_URL,
          changeOrigin: true,
          rewrite: path => path.replace(/^\/backend/, '') 
        }
      }
    }
  }
})
