import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': '/src' },
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Three.js ecosystem — largest chunk, split first
          if (id.includes('node_modules/three') ||
              id.includes('node_modules/@react-three') ||
              id.includes('node_modules/three-stdlib') ||
              id.includes('node_modules/troika') ||
              id.includes('node_modules/meshline') ||
              id.includes('node_modules/stats-gl')) {
            return 'vendor-three'
          }
          // Particles
          if (id.includes('node_modules/tsparticles') ||
              id.includes('node_modules/@tsparticles')) {
            return 'vendor-particles'
          }
          // Animation
          if (id.includes('node_modules/framer-motion') ||
              id.includes('node_modules/gsap') ||
              id.includes('node_modules/motion-')) {
            return 'vendor-motion'
          }
          // Firebase
          if (id.includes('node_modules/firebase') ||
              id.includes('node_modules/@firebase')) {
            return 'vendor-firebase'
          }
          // React core
          if (id.includes('node_modules/react') ||
              id.includes('node_modules/react-dom') ||
              id.includes('node_modules/scheduler')) {
            return 'vendor-react'
          }
          // Everything else in node_modules
          if (id.includes('node_modules')) {
            return 'vendor-misc'
          }
        },
      },
    },
  },
})
