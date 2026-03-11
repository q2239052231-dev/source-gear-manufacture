<template>
  <div class="products-page">
    <div class="page-header">
      <h1>齿轮加工与定制服务</h1>
      <p>专业承接直齿轮、斜齿轮及非标齿轮定制加工</p>
    </div>

    <div class="products-container">
      <!-- 产品分类 -->
      <div class="product-category">
        <h2 class="category-title">按产品类型</h2>
        <div class="product-list">
          <div class="product-item" v-for="item in productList" :key="item.id">
            <img :src="item.image" :alt="item.name" class="product-img" />
            <div class="product-info">
              <h3 class="product-name">{{ item.name }}</h3>
              <p class="product-desc">{{ item.desc }}</p>
              <p class="product-advantage">✅ {{ item.advantage }}</p>
              <a href="tel:13870900650" class="consult-btn">立即咨询</a>
            </div>
          </div>
        </div>
      </div>

      <!-- 按需求分类 -->
      <div class="product-category">
        <h2 class="category-title">按定制需求</h2>
        <div class="product-list">
          <div class="product-item" v-for="item in demandList" :key="item.id">
            <div class="product-info">
              <h3 class="product-name">{{ item.name }}</h3>
              <p class="product-desc">{{ item.desc }}</p>
              <a href="tel:13870900650" class="consult-btn">获取定制方案</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 产品类型数据
interface ProductItem {
  id: number
  name: string
  desc: string
  advantage: string
  image: string
}

// 需求类型数据
interface DemandItem {
  id: number
  name: string
  desc: string
}

// 动态生成图片路径的函数
const getImageUrl = (imageName: string) => {
  return new URL(`../assets/${imageName}`, import.meta.url).href
}

const productList: ProductItem[] = [
  {
    id: 1,
    name: "直齿轮",
    desc: "专业插齿加工 精度可控 适合小批量生产",
    advantage: "精度可控、小批量生产、快速交付",
    image: getImageUrl("直齿轮.jpg")
  },
  {
    id: 2,
    name: "内齿圈",
    desc: "专业插齿加工 高精度内齿圈 适合各类传动系统",
    advantage: "高精度、承载能力强、适合各类传动系统",
    image: getImageUrl("内齿圈.png")
  },
  {
    id: 3,
    name: "外齿圈",
    desc: "高精度外齿圈 承载能力强 适合大型传动系统",
    advantage: "高精度、承载能力强、适合大型传动系统",
    image: getImageUrl("外齿圈.jpg")
  },
  {
    id: 4,
    name: "非标定制齿轮",
    desc: "来图来样定制 经验工程师全程对接 交期可控",
    advantage: "按需定制、专业对接、交期保证",
    image: getImageUrl("非标定制齿轮.jpg")
  }
]

const demandList: DemandItem[] = [
  {
    id: 1,
    name: "小批量齿轮",
    desc: "适合试制、小批量生产需求，快速响应，交期可控"
  },
  {
    id: 2,
    name: "多规格齿轮",
    desc: "支持多种规格齿轮加工，满足不同设备的传动需求"
  },
  {
    id: 3,
    name: "定制类齿轮",
    desc: "来图来样定制，经验工程师一对一全程对接，确保尺寸精度"
  }
]
</script>

<style scoped>
.products-page {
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
.product-category {
  margin-bottom: 80px;
}
.category-title {
  font-size: 28px;
  color: #1e3a8a;
  margin-bottom: 30px;
  padding-bottom: 10px;
  border-bottom: 3px solid #ff6700;
}
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 30px;
}
.product-item {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
  position: relative;
}
.product-item::before {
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
.product-item:hover::before {
  height: 100%;
}
.product-item > * {
  position: relative;
  z-index: 1;
}
.product-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.product-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}
.product-info {
  padding: 20px;
}
.product-name {
  font-size: 22px;
  color: #1e3a8a;
  margin-bottom: 10px;
}
.product-desc {
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
}
.product-advantage {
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
  box-sizing: border-box;
  overflow: visible;
  white-space: nowrap;
  text-overflow: clip;
}
.consult-btn:hover {
  background-color: #e55a00;
}

@media (max-width: 768px) {
  .products-page {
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
  .product-category {
    margin-bottom: 50px;
  }
  .category-title {
    font-size: 22px;
    margin-bottom: 20px;
  }
  .product-list {
    gap: 20px;
  }
  .product-info {
    padding: 16px;
  }
  .product-name {
    font-size: 18px;
  }
  .consult-btn {
    padding: 12px 20px;
    min-height: 46px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}
</style>