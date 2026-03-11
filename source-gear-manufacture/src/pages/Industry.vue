<template>
  <div class="industry-page">
    <div class="page-header">
      <h1>行业应用</h1>
      <p>深耕各行业齿轮解决方案，适配不同场景的传动需求</p>
    </div>

    <div class="industry-container">
      <div class="industry-item" v-for="item in industryList" :key="item.id">
        <img :src="item.image" :alt="item.name" class="industry-img" />
        <div class="industry-info">
          <h3 class="industry-name">{{ item.name }}</h3>
          <p class="industry-desc">{{ item.desc }}</p>
          <p class="industry-solution">🔧 {{ item.solution }}</p>
          <a href="tel:13870900650" class="consult-btn">咨询行业方案</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface IndustryItem {
  id: number
  name: string
  desc: string
  solution: string
  image: string
}

// 动态生成图片路径的函数
const getImageUrl = (imageName: string) => {
  return new URL(`../assets/${imageName}`, import.meta.url).href
}

const industryList: IndustryItem[] = [
  {
    id: 1,
    name: "自动化设备",
    desc: "覆盖流水线、机器人、AGV小车等自动化产线，要求高精度、低噪音、长寿命",
    solution: "定制高精度斜齿轮/直齿轮，精度±0.005mm，噪音低于60dB",
    image: getImageUrl("自动化设备.jpg")
  },
  {
    id: 2,
    name: "工程机械",
    desc: "挖掘机、装载机、起重机等设备，工况恶劣，要求耐冲击、抗疲劳",
    solution: "大模数齿轮定制，选用高强度合金钢，整体调质处理",
    image: getImageUrl("工程机械.jpg")
  },
  {
    id: 3,
    name: "包装机械",
    desc: "灌装机、贴标机、封箱机等，要求传动平稳、定位精准",
    solution: "直齿轮/斜齿轮定制，传动平稳，定位精度达0.01mm",
    image: getImageUrl("包装机械.png")
  },
  {
    id: 4,
    name: "医疗设备",
    desc: "医疗机器人、检测设备，要求超静音、超高精度",
    solution: "5级精度齿轮，特殊润滑处理，噪音低于50dB",
    image: getImageUrl("医疗设备.jpg")
  },
  {
    id: 5,
    name: "注塑机",
    desc: "塑料注塑成型设备，要求高扭矩、稳定性好、寿命长",
    solution: "定制高精度齿轮，适应高温高压环境，传动平稳可靠",
    image: getImageUrl("注塑机.jpg")
  },
  {
    id: 6,
    name: "研磨机",
    desc: "精密研磨设备，要求超高精度、超低噪音、高稳定性",
    solution: "超精密齿轮加工，精度达4级以上，噪音低于45dB",
    image: getImageUrl("研磨机.jpg")
  }
]
</script>

<style scoped>
.industry-page {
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
.industry-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr));
  gap: 40px;
}
.industry-item {
  display: flex;
  gap: 20px;
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
  position: relative;
  padding: 16px;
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
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.industry-img {
  width: 220px;
  height: 220px;
  object-fit: cover;
  flex-shrink: 0;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  margin-top: 50px;
}
.industry-info {
  padding: 20px;
  flex: 1;
}
.industry-name {
  font-size: 24px;
  color: #1e3a8a;
  margin-bottom: 10px;
}
.industry-desc {
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
}
.industry-solution {
  color: #ff6700;
  font-weight: bold;
  margin-bottom: 20px;
}
.consult-btn {
  display: inline-block;
  background-color: #ff6700;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s;
}
.consult-btn:hover {
  background-color: #e55a00;
}

/* 响应式 */
@media (max-width: 768px) {
  .industry-page {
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
  .industry-container {
    gap: 24px;
  }
  .industry-item {
    flex-direction: column;
  }
  .industry-img {
    width: 100%;
    height: 180px;
    border-radius: 6px;
  }
  .industry-info {
    padding: 16px;
  }
  .industry-name {
    font-size: 20px;
  }
  .industry-desc,
  .industry-solution {
    font-size: 14px;
  }
  .consult-btn {
    min-height: 46px;
    padding: 12px 20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  /* 移动端取消颜色渲染效果 */
  .industry-item::before {
    display: none;
  }
  .industry-item:hover {
    transform: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
}
</style>