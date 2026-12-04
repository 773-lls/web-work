import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteMockServe } from 'vite-plugin-mock'          // ← 新增

export default defineConfig(({ command }) => ({
  base: './',
  plugins: [
    vue(),
    viteMockServe({
      configPath: 'vite.mock.config.js',
      enable: command === 'serve',
      logger: true,
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173, open: true },
}))
