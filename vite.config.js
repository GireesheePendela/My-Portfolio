import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Listen on IPv4 so http://localhost and http://127.0.0.1 both work on Windows
    host: '127.0.0.1',
    port: 5173,
    open: true,
  },
})
