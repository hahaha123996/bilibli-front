import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { viteMockServe } from 'vite-plugin-mock'

export default defineConfig({
  plugins: [
    vue(),
    viteMockServe({
      mockPath: 'mock',
      localEnabled: true,
      prodEnabled: false,
      supportTs: false,
      logger: true,
      watchFiles: true,
      injectCode: `
        import { setupProdMockServer } from './mock';
        setupProdMockServer();
      `,
      ignore: /^\_/,
      injectFile: false,
      enable: true
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {
          'primary-color': '#1890ff',
          'link-color': '#1890ff',
          'border-radius-base': '2px',
          'font-family': 'var(--font-family)'
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true
  },
  publicDir: 'public'
}) 