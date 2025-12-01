import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/tscale-page/'   // VERY IMPORTANT FOR GITHUB PAGES
});
