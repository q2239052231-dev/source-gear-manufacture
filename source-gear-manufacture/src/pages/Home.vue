<template>
  <div class="home">
    <!-- 首屏：生死区 -->
    <section class="hero">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">专注齿轮齿圈加工 · 快速响应</h1>
          <p class="hero-subtitle">专业承接直齿轮及非标齿轮定制加工<br>经验工程师一对一全程对接，确保精度与交期可控</p>
          <div class="hero-btns">
            <a href="tel:13870900650" class="btn primary-btn">
              <!-- 改为绑定离线图标变量 -->
              <Icon :icon="phoneCallFill" class="btn-icon" /> 立即咨询工程师
            </a>
            <router-link to="/contact" class="btn secondary-btn">
              <Icon :icon="fileTextFill" class="btn-icon" /> 获取精准报价
            </router-link>
          </div>
          <p class="trust-text">适合试制、定制类齿轮需求，响应快、沟通直接</p>
        </div>
        <div class="hero-img">
          <img src="/src/assets/gear-hero.jpg" alt="高精度齿轮生产实拍" />
        </div>
      </div>
    </section>

    <!-- 第二屏：信任背书 -->
    <section class="trust">
      <div class="trust-container">
        <h2 class="section-title">为什么选择我们</h2>
        <div class="trust-items">
          <div class="trust-item">
            <Icon :icon="toolboxFill" class="item-icon" />
            <h3 class="item-title">专业设备配置</h3>
          </div>
          <div class="trust-item">
            <Icon :icon="gearSixFill" class="item-icon" />
            <h3 class="item-title">多规格加工能力</h3>
          </div>
          <div class="trust-item">
            <Icon :icon="userFill" class="item-icon" />
            <h3 class="item-title">经验工程师对接</h3>
          </div>
          <div class="trust-item">
            <Icon :icon="clockFill" class="item-icon" />
            <h3 class="item-title">快速响应交付</h3>
          </div>
          <div class="trust-item">
            <Icon :icon="slidersHorizontalFill" class="item-icon" />
            <h3 class="item-title">非标定制服务</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- 产品与能力展示 -->
    <section class="products">
      <div class="products-container">
        <h2 class="section-title">核心产品</h2>
        <div class="product-slider">
          <div class="product-cards" ref="productSlider">
            <div class="product-card" v-for="product in productList" :key="product.id">
              <img :src="getImageUrl(product.image)" :alt="product.name" class="product-img" />
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-desc">{{ product.desc }}</p>
              <router-link to="/products" class="product-btn">立即咨询此产品</router-link>
            </div>
          </div>
        </div>
        <router-link to="/products" class="more-btn">查看全部产品 →</router-link>
      </div>
    </section>

    <!-- 行业应用 -->
    <section class="industry">
      <div class="industry-container">
        <h2 class="section-title">行业应用</h2>
        <div class="industry-slider">
          <div class="industry-items" ref="industrySlider">
            <div class="industry-item" v-for="item in industryList" :key="item.id">
              <img :src="getImageUrl(item.image)" :alt="item.name" class="industry-img" />
              <h3 class="industry-name">{{ item.name }}</h3>
              <p class="industry-desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>
        <router-link to="/industry" class="more-btn">查看全部行业 →</router-link>
      </div>
    </section>

    <!-- 成功案例 -->
    <section class="cases">
      <div class="cases-container">
        <h2 class="section-title">成功案例</h2>
        <div class="case-slider">
          <div class="case-cards" ref="caseSlider">
            <div class="case-card" v-for="caseItem in caseList" :key="caseItem.id">
              <div class="case-header">
                <span class="case-industry">{{ caseItem.industry }}</span>
              </div>
              <div class="case-body">
                <h3 class="case-problem">问题：{{ caseItem.problem }}</h3>
                <p class="case-solution">解决方案：{{ caseItem.solution }}</p>
                <p class="case-result">最终效果：{{ caseItem.result }}</p>
              </div>
            </div>
          </div>
        </div>
        <router-link to="/cases" class="more-btn">查看全部案例 →</router-link>
      </div>
    </section>

    <!-- 实物展示 -->
    <section class="strength">
      <div class="strength-container">
        <h2 class="section-title">实物展示</h2>
        <div class="strength-gallery">
          <img :src="getImageUrl('实物展示1.jpg')" alt="实物展示1" class="gallery-img" />
          <img :src="getImageUrl('实物展示2.png')" alt="实物展示2" class="gallery-img" />
          <img :src="getImageUrl('实物展示3.jpg')" alt="实物展示3" class="gallery-img" />
          <img :src="getImageUrl('实物展示4.png')" alt="实物展示4" class="gallery-img" />
        </div>
        <p class="strength-desc"> 经验工程师一对一全程对接 | 小批量多规格稳定加工能力</p>
        <router-link to="/strength" class="more-btn">查看实力与资质 →</router-link>
      </div>
    </section>

    <!-- 转化入口 -->
    <section class="cta">
      <div class="cta-container">
        <h2 class="cta-title">有齿轮定制需求？立即联系我们</h2>
        <p class="cta-subtitle">工程师一对一对接，快速响应，精准报价</p>
        <div class="cta-btns">
          <a href="tel:13870900650" class="btn primary-btn">
            <Icon :icon="phoneCallFill" class="btn-icon" /> 13870900650
          </a>
          <router-link to="/contact" class="btn secondary-btn">
            <Icon :icon="fileTextFill" class="btn-icon" /> 填写需求表单
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 1. 引入离线版 Icon 组件（关键：dist/offline）
import { Icon } from '@iconify/vue/dist/offline'
// 2. 引入所有需要的 ph 图标（离线模式核心）
import phoneCallFill from '@iconify-icons/ph/phone-call-fill'
import fileTextFill from '@iconify-icons/ph/file-text-fill'
import toolboxFill from '@iconify-icons/ph/toolbox-fill'
import gearSixFill from '@iconify-icons/ph/gear-six-fill'
import userFill from '@iconify-icons/ph/user-fill'
import clockFill from '@iconify-icons/ph/clock-fill'
import slidersHorizontalFill from '@iconify-icons/ph/sliders-horizontal-fill'
// 3. （可选）引入 mdi:clock 测试图标
//import mdiClock from '@iconify-icons/mdi/clock'

import { ref, onMounted, onUnmounted } from 'vue'
// 动态生成图片路径的函数
const getImageUrl = (imageName: string) => {
  return new URL(`../assets/${imageName}`, import.meta.url).href
}

// 滑块引用
const productSlider = ref<HTMLElement | null>(null)
const industrySlider = ref<HTMLElement | null>(null)
const caseSlider = ref<HTMLElement | null>(null)

// 触摸事件相关变量
const touchState = ref({
  product: {
    isDragging: false,
    startX: 0,
    currentX: 0,
    isScrolling: false
  },
  industry: {
    isDragging: false,
    startX: 0,
    currentX: 0,
    isScrolling: false
  },
  case: {
    isDragging: false,
    startX: 0,
    currentX: 0,
    isScrolling: false
  }
})

// 初始化触摸事件监听
const initTouchEvents = () => {
  // 产品滑块触摸事件
  if (productSlider.value) {
    const slider = productSlider.value

    slider.addEventListener('touchstart', (e) => handleTouchStart(e, 'product'), { passive: false })
    slider.addEventListener('touchmove', (e) => handleTouchMove(e, 'product'), { passive: false })
    slider.addEventListener('touchend', (e) => handleTouchEnd(e, 'product'))
    slider.addEventListener('touchcancel', (e) => handleTouchEnd(e, 'product'))
  }

  // 行业滑块触摸事件
  if (industrySlider.value) {
    const slider = industrySlider.value

    slider.addEventListener('touchstart', (e) => handleTouchStart(e, 'industry'), { passive: false })
    slider.addEventListener('touchmove', (e) => handleTouchMove(e, 'industry'), { passive: false })
    slider.addEventListener('touchend', (e) => handleTouchEnd(e, 'industry'))
    slider.addEventListener('touchcancel', (e) => handleTouchEnd(e, 'industry'))
  }

  // 案例滑块触摸事件
  if (caseSlider.value) {
    const slider = caseSlider.value

    slider.addEventListener('touchstart', (e) => handleTouchStart(e, 'case'), { passive: false })
    slider.addEventListener('touchmove', (e) => handleTouchMove(e, 'case'), { passive: false })
    slider.addEventListener('touchend', (e) => handleTouchEnd(e, 'case'))
    slider.addEventListener('touchcancel', (e) => handleTouchEnd(e, 'case'))
  }
}

// 处理触摸开始
const handleTouchStart = (e: TouchEvent, type: 'product' | 'industry' | 'case') => {
  if (e.touches.length !== 1) return
  const touch = e.touches[0]
  if (!touch) return

  const state = touchState.value[type]
  state.isDragging = true
  state.startX = touch.pageX
  state.currentX = touch.pageX
  state.isScrolling = false

  // 阻止默认行为，防止页面滚动
  e.preventDefault()
}

// 处理触摸移动
const handleTouchMove = (e: TouchEvent, type: 'product' | 'industry' | 'case') => {
  const state = touchState.value[type]
  if (!state.isDragging || e.touches.length !== 1) return
  const touch = e.touches[0]
  if (!touch) return

  state.currentX = touch.pageX
  const deltaX = state.currentX - state.startX

  // 只有当水平位移大于垂直位移时才认为是滑动
  if (Math.abs(deltaX) > 5) {
    state.isScrolling = true
    e.preventDefault()
  }
}

// 处理触摸结束
const handleTouchEnd = (_e: TouchEvent, type: 'product' | 'industry' | 'case') => {
  const state = touchState.value[type]
  if (!state.isDragging || !state.isScrolling) {
    state.isDragging = false
    return
  }

  const deltaX = state.currentX - state.startX
  const threshold = 50 // 滑动阈值

  if (Math.abs(deltaX) > threshold) {
    // 滑动距离超过阈值，执行滑动
    const direction = deltaX > 0 ? -1 : 1 // 正值向左滑，负值向右滑
    scrollToNext(type, direction)
  }

  state.isDragging = false
  state.isScrolling = false
}

// 滚动到下一个/上一个
const scrollToNext = (type: 'product' | 'industry' | 'case', direction: number) => {
  let slider: HTMLElement | null = null
  let cards: HTMLElement[] = []

  switch (type) {
    case 'product':
      slider = productSlider.value
      if (slider) {
        cards = Array.from(slider.querySelectorAll('.product-card'))
      }
      break
    case 'industry':
      slider = industrySlider.value
      if (slider) {
        cards = Array.from(slider.querySelectorAll('.industry-item'))
      }
      break
    case 'case':
      slider = caseSlider.value
      if (slider) {
        cards = Array.from(slider.querySelectorAll('.case-card'))
      }
      break
  }

  if (!slider || cards.length === 0) return

  // 计算当前滚动位置
  const currentScroll = slider.scrollLeft
  const firstCard = cards[0]
  if (!firstCard) return
  const cardWidth = firstCard.offsetWidth + 16 // 16是gap

  // 计算当前卡片索引
  let currentIndex = Math.round(currentScroll / cardWidth)

  // 更新索引
  currentIndex = Math.max(0, Math.min(currentIndex + direction, cards.length - 1))

  // 滚动到目标位置
  slider.scrollTo({
    left: currentIndex * cardWidth,
    behavior: 'smooth'
  })
}

// 生命周期钩子
onMounted(() => {
  initTouchEvents()
})

onUnmounted(() => {
  // 清理事件监听器
  if (productSlider.value) {
    const slider = productSlider.value
    slider.removeEventListener('touchstart', (e) => handleTouchStart(e, 'product'))
    slider.removeEventListener('touchmove', (e) => handleTouchMove(e, 'product'))
    slider.removeEventListener('touchend', (e) => handleTouchEnd(e, 'product'))
    slider.removeEventListener('touchcancel', (e) => handleTouchEnd(e, 'product'))
  }

  if (industrySlider.value) {
    const slider = industrySlider.value
    slider.removeEventListener('touchstart', (e) => handleTouchStart(e, 'industry'))
    slider.removeEventListener('touchmove', (e) => handleTouchMove(e, 'industry'))
    slider.removeEventListener('touchend', (e) => handleTouchEnd(e, 'industry'))
    slider.removeEventListener('touchcancel', (e) => handleTouchEnd(e, 'industry'))
  }

  if (caseSlider.value) {
    const slider = caseSlider.value
    slider.removeEventListener('touchstart', (e) => handleTouchStart(e, 'case'))
    slider.removeEventListener('touchmove', (e) => handleTouchMove(e, 'case'))
    slider.removeEventListener('touchend', (e) => handleTouchEnd(e, 'case'))
    slider.removeEventListener('touchcancel', (e) => handleTouchEnd(e, 'case'))
  }
})

// 产品列表类型
interface Product {
  id: number
  name: string
  desc: string
  image: string
}

// 行业列表类型
interface IndustryItem {
  id: number
  name: string
  desc: string
  image: string
}

// 案例列表类型
interface CaseItem {
  id: number
  industry: string
  problem: string
  solution: string
  result: string
}

// 产品数据
const productList: Product[] = [
  {
    id: 1,
    name: "直齿轮",
    desc: "专业插齿加工 精度可控",
    image: "直齿轮.jpg"
  },
  {
    id: 2,
    name: "内齿圈",
    desc: "专业插齿加工 高精度内齿圈 适合各类传动系统",
    image: "内齿圈.png"
  },
  {
    id: 3,
    name: "外齿圈",
    desc: "高精度外齿圈 承载能力强 适合大型传动系统",
    image: "外齿圈.jpg"
  },
  {
    id: 4,
    name: "非标定制齿轮",
    desc: "来图来样定制 经验工程师全程对接 交期可控",
    image: "非标定制齿轮.jpg"
  }
]

// 行业应用数据
const industryList: IndustryItem[] = [
  {
    id: 1,
    name: "自动化设备",
    desc: "为自动化产线提供高精度、低噪音传动解决方案",
    image: "自动化设备.jpg"
  },
  {
    id: 2,
    name: "工程机械",
    desc: "耐冲击 抗疲劳 适应恶劣工况环境",
    image: "工程机械.jpg"
  },
  {
    id: 3,
    name: "包装机械",
    desc: "传动平稳 定位精准 适合各类包装设备",
    image: "包装机械.png"
  },
  {
    id: 4,
    name: "医疗设备",
    desc: "超静音 超高精度 适合医疗机器人等设备",
    image: "医疗设备.jpg"
  },
  {
    id: 5,
    name: "注塑机",
    desc: "高扭矩 稳定性好 适应高温高压环境",
    image: "注塑机.jpg"
  },
  {
    id: 6,
    name: "研磨机",
    desc: "超高精度 超低噪音 高稳定性",
    image: "研磨机.jpg"
  }
]

// 成功案例数据
const caseList: CaseItem[] = [
  {
    id: 1,
    industry: "某大型自动化设备厂商",
    problem: "原有齿轮噪音大，精度不足，影响产线稳定性",
    solution: "定制高精度斜齿轮，优化齿形设计，严格控制加工公差",
    result: "噪音降低30%，精度提升至±0.005mm，产线故障率下降80%"
  },
  {
    id: 2,
    industry: "某减速机生产企业",
    problem: "批量供货交期不稳定，产品一致性差",
    solution: "启用自动化生产线，建立全流程质检体系，优化供应链",
    result: "交期缩短20%，产品合格率99.8%，长期稳定供货"
  },
  {
    id: 3,
    industry: "某工程机械厂家",
    problem: "齿轮耐磨性能不足，使用寿命短",
    solution: "选用优质合金钢材料，采用渗碳淬火工艺，优化热处理参数",
    result: "齿轮使用寿命提升2倍，客户满意度显著提高"
  }
]
</script>

<style scoped>
.home {
  max-width: 100%;
  overflow-x: hidden;
}
/* 全局通用样式 */
.section-title {
  font-size: 32px;
  color: #1e3a8a;
  text-align: center;
  margin-bottom: 50px;
  position: relative;
}
.section-title::after {
  content: '';
  display: block;
  width: 80px;
  height: 4px;
  background-color: #ff6700;
  margin: 15px auto 0;
  border-radius: 2px;
}
.more-btn {
  display: inline-block;
  margin: 40px auto 0;
  color: #1e3a8a;
  text-decoration: none;
  font-weight: bold;
  transition: color 0.3s;
}
.more-btn:hover {
  color: #ff6700;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 15px 30px;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.3s;
}
.primary-btn {
  background-color: #ff6700;
  color: white;
  border: none;
}
.primary-btn:hover {
  background-color: #e55a00;
  transform: translateY(-2px);
}
.secondary-btn {
  background-color: white;
  color: #ff6700;
  border: 2px solid #ff6700;
}
.secondary-btn:hover {
  background-color: #fff5ed;
  transform: translateY(-2px);
}
.btn-icon {
  font-size: 18px;
}

/* 首屏样式 */
.hero {
  background-color: #f8fafc;
  padding: 80px 0;
  position: relative;
  overflow: hidden;
}
.hero-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
}
.hero-content {
  flex: 1;
}
.hero-title {
  font-size: 42px;
  color: #1e3a8a;
  line-height: 1.4;
  margin-bottom: 20px;
}
.hero-subtitle {
  font-size: 18px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 40px;
}
.hero-btns {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}
.trust-text {
  font-size: 16px;
  color: #666;
}
.highlight {
  color: #ff6700;
  font-weight: bold;
  font-size: 18px;
}
.hero-img {
  flex: 1;
}
.hero-img img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

/* 信任背书样式 */
.trust {
  padding: 80px 0;
  background-color: white;
}
.trust-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.trust-items {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px;
}
.trust-item {
  text-align: center;
  width: 180px;
}
.item-icon {
  font-size: 48px;
  color: #ff6700;
  margin-bottom: 20px;
}
.item-title {
  font-size: 18px;
  color: #333;
  font-weight: bold;
}

/* 产品展示样式 */
.products {
  padding: 80px 0;
  background-color: #f8fafc;
}
.products-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
}
.product-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}
.product-card {
    background-color: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s;
    position: relative;
  }
  .product-card::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 0;
    background-color: rgba(255, 103, 0, 0.15);
    transition: height 0.5s ease;
    z-index: 0;
  }
  .product-card:hover::before {
    height: 100%;
  }
  .product-card > * {
    position: relative;
    z-index: 1;
  }
  .product-card:hover {
    transform: translateY(-5px);
  }
.product-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 8px 8px 0 0;
}
.product-name {
  font-size: 20px;
  color: #1e3a8a;
  margin: 20px 0 10px;
}
.product-desc {
  color: #666;
  padding: 0 20px;
  margin-bottom: 20px;
  line-height: 1.5;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.product-btn {
    display: block;
    background-color: #ff6700;
    color: white;
    text-decoration: none;
    padding: 12px;
    margin: 0 20px 20px;
    border-radius: 5px;
    font-weight: bold;
    transition: all 0.3s;
    text-align: center;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .product-btn:hover {
    background-color: #e55a00;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

/* 行业应用样式 */
.industry {
  padding: 80px 0;
  background-color: white;
}
.industry-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
}
.industry-items {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}
.industry-item {
    background-color: #f8fafc;
    border-radius: 10px;
    padding: 20px;
    transition: transform 0.3s;
    position: relative;
    overflow: hidden;
  }
  .industry-item::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 0;
    background-color: rgba(255, 103, 0, 0.15);
    transition: height 0.5s ease;
    z-index: 0;
  }
  .industry-item:hover::before {
    height: 100%;
  }
  .industry-item > * {
    position: relative;
    z-index: 1;
  }
  .industry-item:hover {
    transform: translateY(-5px);
  }
.industry-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 5px;
  margin-bottom: 15px;
}
.industry-name {
  font-size: 20px;
  color: #1e3a8a;
  margin-bottom: 10px;
}
.industry-desc {
  color: #666;
  line-height: 1.6;
}

/* 成功案例样式 */
.cases {
  padding: 80px 0;
  background-color: #f8fafc;
}
.cases-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
}
.case-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 30px;
}
.case-card {
    background-color: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    text-align: left;
    transition: all 0.3s;
  }
  .case-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
.case-header {
  background-color: #1e3a8a;
  padding: 15px 20px;
}
.case-industry {
  color: white;
  font-weight: bold;
  font-size: 16px;
}
.case-body {
  padding: 20px;
}
.case-problem {
  color: #333;
  font-size: 18px;
  margin-bottom: 10px;
}
.case-solution, .case-result {
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
}
.case-result {
  color: #ff6700;
  font-weight: bold;
}

/* 实力展示样式 */
.strength {
  padding: 80px 0;
  background-color: white;
}
.strength-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
}
.strength-gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-bottom: 30px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}
.gallery-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}
.gallery-img:hover {
  transform: scale(1.05);
}
.strength-desc {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
}

/* 转化入口样式 */
.cta {
  padding: 80px 0;
  background-color: #1e3a8a;
  color: white;
  text-align: center;
  padding-bottom: max(80px, calc(80px + env(safe-area-inset-bottom)));
  width: 100%;
  overflow-x: hidden;
}
.cta-container {
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  padding: 0 20px;
}
.cta-title {
  font-size: 36px;
  margin-bottom: 20px;
  overflow-wrap: break-word;
  word-break: break-word;
}
.cta-subtitle {
  font-size: 18px;
  margin-bottom: 40px;
  opacity: 0.9;
  overflow-wrap: break-word;
  word-break: break-word;
}
.cta-btns {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}
/* 按钮基础样式优化 */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 15px 30px;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.3s;
  box-sizing: border-box;
  white-space: nowrap;
  overflow: visible;
}

/* 响应式适配 */
@media (max-width: 992px) {
  .hero-title {
    font-size: 36px;
  }
  .section-title {
    font-size: 28px;
  }
  .cta-title {
    font-size: 32px;
  }
}
@media (max-width: 768px) {
  .hero {
    padding: 40px 0 50px;
  }
  .hero-container {
    flex-direction: column;
    text-align: center;
    padding: 0 16px;
    gap: 32px;
    align-items: center;
  }
  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
  .hero-img {
    order: -1;
  }
  .hero-btns {
    justify-content: center;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
    width: 100%;
  }
  .hero-title {
    font-size: 26px;
    margin-bottom: 16px;
  }
  .hero-subtitle {
    font-size: 15px;
    margin-bottom: 28px;
  }
  .btn {
    width: 100%;
    max-width: 320px;
    justify-content: center;
    padding: 14px 24px;
    min-height: 48px;
  }
  .trust,
  .products,
  .industry,
  .cases,
  .strength {
    padding: 50px 0;
  }
  .trust-container,
  .products-container,
  .industry-container,
  .cases-container,
  .strength-container {
    padding: 0 16px;
  }
  .trust-items {
    gap: 24px 16px;
    justify-content: space-around;
  }
  .trust-item {
    width: calc(50% - 12px);
    min-width: 0;
  }
  .item-icon {
    font-size: 40px;
    margin-bottom: 12px;
  }
  .item-title {
    font-size: 15px;
  }
  .section-title {
    font-size: 22px;
    margin-bottom: 28px;
  }
  .section-title::after {
    margin-top: 12px;
  }
  .product-cards,
  .industry-items {
    gap: 20px;
  }
  .product-card,
  .industry-item {
    min-width: 0;
  }
  .product-btn {
    margin: 0 16px 16px;
    min-height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .case-cards {
    gap: 20px;
  }
  .case-body,
  .case-header {
    padding: 16px;
  }
  .case-problem {
    font-size: 16px;
  }
  .cta {
    padding: 50px 16px;
    padding-bottom: max(50px, calc(50px + env(safe-area-inset-bottom)));
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
  }
  .cta-container {
    width: 100%;
    max-width: 100%;
    padding: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .cta-title {
    min-width: 0;
    font-size: 22px;
    margin-bottom: 12px;
  }
  .cta-subtitle {
    min-width: 0;
    font-size: 15px;
    margin-bottom: 28px;
  }
  .cta-btns {
    flex-direction: column;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-width: 0;
  }
  .cta-btns .btn {
    margin: 0 auto;
    max-width: 100%;
    width: 100%;
    box-sizing: border-box;
    padding: 14px 16px;
    overflow: visible;
    white-space: nowrap;
    text-overflow: clip;
  }
  .btn {
    box-sizing: border-box;
    overflow: visible;
    white-space: nowrap;
    text-overflow: clip;
  }
  .more-btn {
    margin-top: 24px;
    font-size: 15px;
  }
  /* 移动端水平滚动布局 */
  /* 产品卡片 */
  .product-slider {
    position: relative;
  }
  .product-cards {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 16px;
    padding: 0 16px 16px;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }
  .product-cards::-webkit-scrollbar {
    display: none;
  }
  .product-card {
    flex: 0 0 calc(100% - 32px);
    max-width: calc(100% - 32px);
    scroll-snap-align: center;
    box-sizing: border-box;
  }

  /* 滑块指示器 */
  .slider-indicators {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 16px;
  }
  .indicator {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #ddd;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .indicator.active {
    width: 24px;
    border-radius: 4px;
    background-color: #ff6700;
  }
  .product-img {
    height: 180px;
  }
  .product-name {
    font-size: 18px;
    margin: 16px 0 8px;
  }
  .product-desc {
    padding: 0 16px;
    margin-bottom: 16px;
    height: auto;
    min-height: 60px;
  }
  .product-btn {
    margin: 0 16px 16px;
  }

  /* 行业应用 */
  .industry-slider {
    position: relative;
  }
  .industry-items {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 16px;
    padding: 0 16px 16px;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }
  .industry-items::-webkit-scrollbar {
    display: none;
  }
  .industry-item {
    flex: 0 0 calc(100% - 32px);
    max-width: calc(100% - 32px);
    scroll-snap-align: center;
    box-sizing: border-box;
  }
  .industry-img {
    height: 160px;
  }
  .industry-name {
    font-size: 18px;
    margin-bottom: 8px;
  }

  /* 成功案例 */
  .case-slider {
    position: relative;
  }
  .case-cards {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 16px;
    padding: 0 16px 16px;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }
  .case-cards::-webkit-scrollbar {
    display: none;
  }
  .case-card {
    flex: 0 0 calc(100% - 32px);
    max-width: calc(100% - 32px);
    scroll-snap-align: center;
    box-sizing: border-box;
  }

  /* 移动端实物展示布局 */
  .strength-gallery {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .gallery-img {
    height: 140px;
  }
  /* 移动端取消颜色渲染效果 */
  .product-card::before {
    display: none;
  }
  .product-card:hover {
    transform: none;
  }
  .industry-item::before {
    display: none;
  }
  .industry-item:hover {
    transform: none;
  }
  .case-card:hover {
    transform: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
  .gallery-img:hover {
    transform: none;
  }
  /* 修复移动端滑动问题 */
  .product-cards {
    scroll-snap-type: x proximity;
  }
  .industry-items {
    scroll-snap-type: x proximity;
  }
  .case-cards {
    scroll-snap-type: x proximity;
  }
}
</style>