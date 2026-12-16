import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Папки, к которым можно обращаться по короткому пути: import Button from 'components/ui/Button'
const folders = ['api', 'components', 'hooks', 'pages', 'routes', 'store', 'utils']

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      folders.map((folder) => [folder, path.resolve(import.meta.dirname, 'src', folder)]),
    ),
  },
})
