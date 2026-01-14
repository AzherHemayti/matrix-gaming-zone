import { defineConfig } from 'vite'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  root: '.', // project root (jahan index.html hai)
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src') // src folder ka shortcut @
    }
  },
  server: {
    port: 5173,      // default port 5173 hai, change kar sakte ho
    open: true       // start hote hi browser open ho jaye
  },
  build: {
    outDir: 'dist',  // production build folder
    emptyOutDir: true
  }
})
