// vite.config.ts
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        // The main entry point (your table of contents)
        main: resolve(__dirname, 'index.html'),
        
        // Entry point for chapter 2
        chapter2: resolve(__dirname, 'src/chapter_2/index.html'),
        
        // Add more chapters here as you progress...
      },
    },
  },
});