import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' works on any GitHub Pages path. Override with VITE_BASE=/repo-name/ if you prefer absolute.
export default defineConfig({
  base: process.env.VITE_BASE ?? './',
  plugins: [react()],
});
