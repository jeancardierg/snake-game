import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/snake-game/',
  build: {
    chunkSizeWarningLimit: 600,   // the three.js chunk is ~550 kB on its own
    rolldownOptions: {
      output: {
        // three.js and React in their own files: they rarely change, so after a
        // deploy returning players re-download only the game's own code.
        codeSplitting: {
          groups: [
            { name: 'three', test: /node_modules[\\/]three[\\/]/ },
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
  test: {
    // Use jsdom so React components and browser APIs (canvas, localStorage) are available
    environment: 'jsdom',
    globals: true,
    // Run this setup file before every test suite to configure jest-dom matchers
    setupFiles: './src/test/setup.js',
  },
})
