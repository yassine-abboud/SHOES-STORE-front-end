import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true, // هادي كتقول لـ Vite: يا إما 5173 يا إما بلاش (ما تمشيش لـ 5174)
  },
})