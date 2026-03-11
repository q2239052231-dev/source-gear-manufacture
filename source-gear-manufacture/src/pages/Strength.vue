<template>
  <div class="strength-page">
    <div class="page-header">
      <h1>实力与资质</h1>
      <p>10+年齿轮加工经验，全流程可控，品质有保障</p>
    </div>

    <!-- 生产流程 -->
    <div class="production-process">
      <h2 class="section-title">生产流程</h2>
      <div class="process-list">
        <div class="process-item" v-for="item in processList" :key="item.id">
          <div class="process-step">{{ item.step }}</div>
          <h3 class="process-name">{{ item.name }}</h3>
          <p class="process-desc">{{ item.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 检测能力 -->
    <div class="detection">
      <h2 class="section-title">检测能力</h2>
      <div class="detect-list">
        <div class="detect-item" v-for="item in detectList" :key="item.id">
          <h3 class="detect-name">{{ item.name }}</h3>
          <p class="detect-desc">{{ item.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 工厂展示 -->
    <div class="factory">
      <h2 class="section-title">工厂实拍</h2>
      <div class="factory-slider">
        <div class="factory-gallery" ref="factorySlider">
          <img :src="item" alt="工厂实拍" class="gallery-img" v-for="(item, index) in factoryImgs" :key="index" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// 生产流程数据
interface ProcessItem {
  id: number
  step: string
  name: string
  desc: string
}

// 检测数据
interface DetectItem {
  id: number
  name: string
  desc: string
}

// 动态生成图片路径的函数
const getImageUrl = (imageName: string) => {
  return new URL(`../assets/${imageName}`, import.meta.url).href
}

// 滑块引用
const factorySlider = ref<HTMLElement | null>(null)

// 触摸事件相关变量
const touchState = ref({
  isDragging: false,
  startX: 0,
  currentX: 0,
  isScrolling: false
})

// 初始化触摸事件监听
const initTouchEvents = () => {
  if (factorySlider.value) {
    const slider = factorySlider.value
    
    slider.addEventListener('touchstart', handleTouchStart, { passive: false })
    slider.addEventListener('touchmove', handleTouchMove, { passive: false })
    slider.addEventListener('touchend', handleTouchEnd)
    slider.addEventListener('touchcancel', handleTouchEnd)
  }
}

// 处理触摸开始
const handleTouchStart = (e: TouchEvent) => {
  if (e.touches.length !== 1) return
  const touch = e.touches[0]
  if (!touch) return
  
  touchState.value.isDragging = true
  touchState.value.startX = touch.pageX
  touchState.value.currentX = touch.pageX
  touchState.value.isScrolling = false
  
  // 阻止默认行为，防止页面滚动
  e.preventDefault()
}

// 处理触摸移动
const handleTouchMove = (e: TouchEvent) => {
  if (!touchState.value.isDragging || e.touches.length !== 1) return
  const touch = e.touches[0]
  if (!touch) return
  
  touchState.value.currentX = touch.pageX
  const deltaX = touchState.value.currentX - touchState.value.startX
  
  // 只有当水平位移大于垂直位移时才认为是滑动
  if (Math.abs(deltaX) > 5) {
    touchState.value.isScrolling = true
    e.preventDefault()
  }
}

// 处理触摸结束
const handleTouchEnd = (_e: TouchEvent) => {
  if (!touchState.value.isDragging || !touchState.value.isScrolling) {
    touchState.value.isDragging = false
    return
  }
  
  const deltaX = touchState.value.currentX - touchState.value.startX
  const threshold = 50 // 滑动阈值
  
  if (Math.abs(deltaX) > threshold) {
    // 滑动距离超过阈值，执行滑动
    const direction = deltaX > 0 ? -1 : 1 // 正值向左滑，负值向右滑
    scrollToNext(direction)
  }
  
  touchState.value.isDragging = false
  touchState.value.isScrolling = false
}

// 滚动到下一个/上一个
const scrollToNext = (direction: number) => {
  if (!factorySlider.value) return
  
  const slider = factorySlider.value
  const cards = Array.from(slider.querySelectorAll('.gallery-img'))
  
  if (cards.length === 0) return
  
  // 计算当前滚动位置
  const currentScroll = slider.scrollLeft
  const firstCard = cards[0]
  if (!firstCard) return
  const cardWidth = (firstCard as HTMLElement).offsetWidth + 16 // 16是gap
  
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
  if (factorySlider.value) {
    const slider = factorySlider.value
    slider.removeEventListener('touchstart', handleTouchStart)
    slider.removeEventListener('touchmove', handleTouchMove)
    slider.removeEventListener('touchend', handleTouchEnd)
    slider.removeEventListener('touchcancel', handleTouchEnd)
  }
})

// 生产流程数据
const processList: ProcessItem[] = [
  {
    id: 1,
    step: "01",
    name: "原材料采购",
    desc: "选用优质合金钢材料，严格把控原材料质量，确保齿轮的强度和耐用性"
  },
  {
    id: 2,
    step: "02",
    name: "下料加工",
    desc: "根据图纸要求进行精准下料，保证毛坯尺寸精度，为后续加工奠定基础"
  },
  {
    id: 3,
    step: "03",
    name: "粗加工",
    desc: "CNC数控车床加工，去除多余材料，形成齿轮毛坯基本形状"
  },
  {
    id: 4,
    step: "04",
    name: "齿轮加工",
    desc: "数控滚齿机或插齿机加工，确保齿形、齿向精度符合设计要求"
  },
  {
    id: 5,
    step: "05",
    name: "热处理",
    desc: "可控气氛渗碳淬火，提高齿轮硬度和耐磨性，确保齿轮使用寿命"
  },
  {
    id: 6,
    step: "06",
    name: "精加工",
    desc: "数控磨齿机精磨齿轮，达到5级精度标准，保证齿轮传动平稳性"
  },
  {
    id: 7,
    step: "07",
    name: "质量检测",
    desc: "齿轮检测仪全面检测，包括齿形、齿向、周节累积误差等关键参数"
  },
  {
    id: 8,
    step: "08",
    name: "包装发货",
    desc: "专业包装，确保齿轮在运输过程中不受损伤，安全送达客户"
  }
]

const detectList: DetectItem[] = [
  {
    id: 1,
    name: "齿轮检测仪",
    desc: "检测齿形、齿向、周节累积误差，精度±0.001mm"
  },
  {
    id: 2,
    name: "硬度计",
    desc: "检测表面硬度和芯部硬度，范围HRC20-70"
  },
  {
    id: 3,
    name: "粗糙度仪",
    desc: "检测齿轮表面粗糙度，精度达Ra0.01μm"
  },
  {
    id: 4,
    name: "圆度仪",
    desc: "检测齿轮内孔、外圆的圆度误差，保证装配精度"
  }
]

// 工厂图片
const factoryImgs = [
  getImageUrl("工厂环境主.jpg"),
  getImageUrl("工厂环境1.jpg"),
  getImageUrl("工厂环境2.jpg"),
  getImageUrl("工厂环境3.jpg"),
  getImageUrl("工厂环境4.jpg"),
  getImageUrl("工厂环境5.jpg"),
]
</script>

<style scoped>
.strength-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 50px 20px;
}
.page-header {
  text-align: center;
  margin-bottom: 60px;
}
.page-header h1 {
  font-size: 36px;
  color: #1e3a8a;
  margin-bottom: 15px;
}
.page-header p {
  font-size: 18px;
  color: #666;
}
.section-title {
  font-size: 28px;
  color: #1e3a8a;
  margin-bottom: 30px;
  padding-bottom: 10px;
  border-bottom: 3px solid #ff6700;
}

/* 生产流程 */
.production-process {
  margin-bottom: 80px;
}
.process-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 30px;
}
.process-item {
  background-color: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  transition: transform 0.3s;
}
.process-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.process-step {
  font-size: 48px;
  font-weight: bold;
  color: rgba(255, 103, 0, 0.1);
  position: absolute;
  top: -10px;
  right: 10px;
  z-index: 0;
}
.process-name {
  font-size: 22px;
  color: #1e3a8a;
  margin-bottom: 15px;
  position: relative;
  z-index: 1;
}
.process-desc {
  color: #666;
  line-height: 1.6;
  position: relative;
  z-index: 1;
}

/* 检测能力 */
.detection {
  margin-bottom: 80px;
}
.detect-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
.detect-item {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
.detect-name {
  font-size: 20px;
  color: #1e3a8a;
  margin-bottom: 10px;
}
.detect-desc {
  color: #666;
}

/* 工厂展示 */
.factory {
  margin-bottom: 40px;
}
.factory-slider {
  position: relative;
}
.factory-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.gallery-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
  background-color: #f8f9fa;
}
.gallery-img:hover {
  transform: scale(1.05);
}

/* 滑块指示器 - 仅在移动端显示 */
.slider-indicators {
  display: none;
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

@media (max-width: 768px) {
  .strength-page {
    padding: 30px 16px 50px;
  }
  .page-header {
    margin-bottom: 40px;
  }
  .page-header h1 {
    font-size: 26px;
  }
  .page-header p {
    font-size: 15px;
  }
  .production-process,
  .detection {
    margin-bottom: 50px;
  }
  .section-title {
    font-size: 22px;
    margin-bottom: 20px;
  }
  .process-list,
  .detect-list,
  .factory-gallery {
    gap: 20px;
  }
  .process-item,
  .detect-item {
    padding: 16px;
  }
  .process-name,
  .detect-name {
    font-size: 18px;
  }
  .process-step {
    font-size: 36px;
    top: -5px;
    right: 5px;
  }
  .factory {
    margin-bottom: 30px;
  }
  /* 移动端工厂实拍水平滚动布局 */
  .factory-gallery {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 16px;
    padding: 0 16px 16px;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }
  .factory-gallery::-webkit-scrollbar {
    display: none;
  }
  .gallery-img {
    flex: 0 0 calc(100% - 32px);
    max-width: calc(100% - 32px);
    scroll-snap-align: center;
    box-sizing: border-box;
  }
  /* 移动端显示滑块指示器 */
  .slider-indicators {
    display: flex;
  }
  /* 移动端取消颜色渲染效果 */
  .process-item::before {
    display: none;
  }
  .process-item:hover {
    transform: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
  .detect-item:hover {
    transform: none;
  }
  .gallery-img:hover {
    transform: none;
  }
}
</style>