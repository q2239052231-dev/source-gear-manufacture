<template>
  <div id="app">
    <!-- 导航栏 -->
    <Navbar />
    <!-- 悬浮咨询组件 -->
    <FloatConsult />
    <!-- 路由视图 -->
    <main>
      <router-view />
    </main>
    <!-- 底部联系方式 -->
    <FooterContact />
  </div>
</template>

<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import FloatConsult from './components/FloatConsult.vue'
import FooterContact from './components/FooterContact.vue'

</script>

<style>
/* 全局：避免 padding 导致宽度溢出 */
*, *::before, *::after {
  box-sizing: border-box;
}
/* 全局移动端基础 */
html {
  -webkit-text-size-adjust: 100%;
  overflow-x: hidden;
}
body {
  overflow-x: hidden;
  -webkit-tap-highlight-color: rgba(255, 103, 0, 0.2);
}
</style>
<style scoped>
#app {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #333;
  overflow-x: hidden;
}
main {
  min-height: calc(100vh - 80px - 200px);
}
@media (max-width: 768px) {
  main {
    min-height: calc(100vh - 56px - 220px);
  }
}
</style>