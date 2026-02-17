import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: ['.jsx', '.js', '.tsx', '.ts'], // .jsx первый!
  },
  esbuild: {
    loader: 'jsx', // Обрабатывать .js как JSX
    include: /src\/.*\.js$/, // Все .js файлы в src
  }
})
