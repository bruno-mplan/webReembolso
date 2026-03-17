import { createVuePlugin } from 'vite-plugin-vue2'

export default {
  plugins: [createVuePlugin()],
  base: '/reembolso', // Define the base path for the application
  server: {
    port: 3000,
    open: true
  },
}