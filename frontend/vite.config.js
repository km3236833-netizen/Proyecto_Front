import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// En GitHub Pages el workflow define VITE_BASE=/nombre-del-repo/
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/proyecto01/',
})
