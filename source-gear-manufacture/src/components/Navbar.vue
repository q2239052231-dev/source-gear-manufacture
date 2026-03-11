<template>
  <nav class="navbar">
    <div class="nav-container">
      <!-- 品牌logo -->
      <router-link to="/" class="logo" @click="menuOpen = false">
        <span class="logo-text">南昌万成机电制造有限公司</span>
      </router-link>
      <!-- 桌面端导航菜单 -->
      <ul class="nav-list">
        <li><router-link to="/" class="nav-link">首页</router-link></li>
        <li><router-link to="/products" class="nav-link">产品方案</router-link></li>
        <li><router-link to="/industry" class="nav-link">行业应用</router-link></li>
        <li><router-link to="/cases" class="nav-link">成功案例</router-link></li>
        <li><router-link to="/strength" class="nav-link">实力与资质</router-link></li>
        <li><router-link to="/about" class="nav-link">关于我们</router-link></li>
      </ul>
      <!-- 桌面端咨询按钮 -->
      <router-link to="/contact" class="consult-btn consult-btn-desk">
        <Icon :icon="phoneCallFill" class="btn-icon" />
        联系我们
      </router-link>
      <!-- 移动端：汉堡按钮 -->
      <button
        type="button"
        class="hamburger"
        :class="{ active: menuOpen }"
        aria-label="打开菜单"
        @click="menuOpen = !menuOpen"
      >
        <span class="hamburger-bar"></span>
        <span class="hamburger-bar"></span>
        <span class="hamburger-bar"></span>
      </button>
    </div>
    <!-- 移动端：侧滑菜单 -->
    <Transition name="slide">
      <div v-show="menuOpen" class="mobile-overlay" @click="menuOpen = false" />
    </Transition>
    <Transition name="slide-panel">
      <div v-show="menuOpen" class="mobile-menu">
        <ul class="mobile-nav-list">
          <li><router-link to="/" class="mobile-link" @click="menuOpen = false">首页</router-link></li>
          <li><router-link to="/products" class="mobile-link" @click="menuOpen = false">产品方案</router-link></li>
          <li><router-link to="/industry" class="mobile-link" @click="menuOpen = false">行业应用</router-link></li>
          <li><router-link to="/cases" class="mobile-link" @click="menuOpen = false">成功案例</router-link></li>
          <li><router-link to="/strength" class="mobile-link" @click="menuOpen = false">实力与资质</router-link></li>
          <li><router-link to="/about" class="mobile-link" @click="menuOpen = false">关于我们</router-link></li>
        </ul>
        <router-link to="/contact" class="mobile-consult-btn" @click="menuOpen = false">
          <Icon :icon="phoneCallFill" class="btn-icon" />
          联系我们
        </router-link>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Icon } from '@iconify/vue/dist/offline'
import phoneCallFill from '@iconify-icons/ph/phone-call-fill'

const menuOpen = ref(false)

// 打开菜单时禁止 body 滚动，关闭时恢复
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})
</script>

<style scoped>
.navbar {
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 999;
}
.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
}
.logo {
  text-decoration: none;
}
.logo-text {
  font-size: 22px;
  font-weight: bold;
  color: #1e3a8a;
}
.nav-list {
  display: flex;
  list-style: none;
  gap: 30px;
}
.nav-link {
  text-decoration: none;
  color: #333;
  font-size: 16px;
  transition: color 0.3s;
}
.nav-link:hover, .nav-link.router-link-active {
  color: #ff6700;
}
.consult-btn {
  background-color: #ff6700;
  color: white;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: bold;
  transition: background-color 0.3s;
}
.consult-btn:hover {
  background-color: #e55a00;
}
.btn-icon {
  font-size: 16px;
}

/* 汉堡按钮：默认隐藏 */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.hamburger-bar {
  display: block;
  width: 22px;
  height: 2px;
  background: #333;
  border-radius: 1px;
  transition: transform 0.3s, opacity 0.3s;
}
.hamburger.active .hamburger-bar:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.hamburger.active .hamburger-bar:nth-child(2) {
  opacity: 0;
}
.hamburger.active .hamburger-bar:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* 移动端遮罩与侧滑菜单 */
.mobile-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 998;
}
.mobile-menu {
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(280px, 85vw);
  background: #fff;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
  z-index: 999;
  padding: 80px 24px 24px;
  padding-bottom: max(24px, env(safe-area-inset-bottom));
  flex-direction: column;
  overflow-y: auto;
}
.mobile-nav-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
}
.mobile-link {
  display: block;
  padding: 14px 0;
  font-size: 16px;
  color: #333;
  text-decoration: none;
  border-bottom: 1px solid #f0f0f0;
  -webkit-tap-highlight-color: transparent;
}
.mobile-link:hover,
.mobile-link.router-link-active {
  color: #ff6700;
}
.mobile-consult-btn {
  margin-top: auto;
  background: #ff6700;
  color: #fff;
  text-decoration: none;
  padding: 14px 20px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: bold;
  min-height: 48px;
}

.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.3s;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}

.slide-panel-enter-active,
.slide-panel-leave-active {
  transition: transform 0.3s ease;
}
.slide-panel-enter-from,
.slide-panel-leave-to {
  transform: translateX(100%);
}

/* 响应式适配 */
@media (max-width: 992px) {
  .nav-list {
    gap: 15px;
  }
  .consult-btn-desk {
    padding: 8px 15px;
    font-size: 14px;
  }
}
@media (max-width: 768px) {
  .nav-list,
  .consult-btn-desk {
    display: none;
  }
  .hamburger {
    display: flex;
  }
  .mobile-overlay,
  .mobile-menu {
    display: flex;
  }
  .nav-container {
    height: 56px;
    padding: 0 16px;
  }
  .logo-text {
    font-size: 18px;
  }
}
</style>