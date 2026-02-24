import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    //two bellow required for a component and integration tests
    environment: 'jsdom',
    globals: true,

    //runs the code inside the file before all tests
    setupFiles: './setupTests.js',
  }
});