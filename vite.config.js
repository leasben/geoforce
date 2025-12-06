import { defineConfig } from 'vite'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  root: '.', 
  build: {
    sourcemap: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'), 
        responsibleInvesting: resolve(__dirname, 'responsible-investing.html'),
        about: resolve(__dirname, 'about-us.html'),
        services: resolve(__dirname, 'services.html'),
        contact: resolve(__dirname, 'contact.html'),
        projects: resolve(__dirname, 'projects.html'),
      },
      output: {
        dir: 'dist', // Output directory for the build
       
      },
    },
  },
})

