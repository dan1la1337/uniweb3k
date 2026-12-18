import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Папки, к которым можно обращаться по короткому пути: import Header from 'components/Header'
const folders = ['api', 'components', 'data', 'hooks', 'pages', 'utils']

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      folders.map((folder) => [folder, path.resolve(import.meta.dirname, 'src', folder)]),
    ),
  },
})
