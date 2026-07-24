// vite.config.js
// This file configures Vite — the build tool that compiles the React code
// into something browsers can understand.
// We add two plugins:
//   1. react() — enables JSX transformation (turning JSX into JavaScript)
//   2. tailwindcss() — enables Tailwind CSS processing

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})