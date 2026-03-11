import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue()
  ],
  // 1. 静态资源路径依然指向/static/（适配Django的STATIC_URL）
  base: '/static/',
  build: {
    outDir: 'dist', // 打包到dist目录
    assetsDir: 'assets',
    emptyOutDir: true,
    // 2. 关键：强制index.html的资源路径前缀是/static/，但页面路径不变
    rollupOptions: {
      output: {
        // 静态资源输出路径（带static）
        assetFileNames: 'assets/[name].[hash].[ext]',
        chunkFileNames: 'assets/[name].[hash].js',
        entryFileNames: 'assets/[name].[hash].js',
      }
    }
  },
  server: {
    port: 5173,
    cors: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
})