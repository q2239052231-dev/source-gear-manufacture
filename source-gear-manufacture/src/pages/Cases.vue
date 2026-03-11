<template>
  <div class="cases-page">
    <div class="page-header">
      <h1>成功案例</h1>
      <p>已为300+企业解决齿轮传动问题，客户满意度98%+</p>
    </div>

    <div class="cases-container">
      <div class="case-card" v-for="item in caseList" :key="item.id">
        <div class="case-header">
          <span class="case-industry">{{ item.industry }}</span>
          <span class="case-tag">{{ item.tag }}</span>
        </div>
        <div class="case-body">
          <h3 class="case-title">客户痛点：{{ item.problem }}</h3>
          <div class="case-content">
            <div class="content-item">
              <h4>我们的方案：</h4>
              <p>{{ item.solution }}</p>
            </div>
            <div class="content-item">
              <h4>实施效果：</h4>
              <p class="result">{{ item.result }}</p>
            </div>
            <div class="content-item">
              <h4>客户评价：</h4>
              <p>{{ item.feedback }}</p>
            </div>
          </div>
          <a href="tel:400-888-9999" class="consult-btn">定制同款方案</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface CaseItem {
  id: number
  industry: string
  tag: string
  problem: string
  solution: string
  result: string
  feedback: string
}

const caseList: CaseItem[] = [
  {
    id: 1,
    industry: "某大型自动化设备厂商",
    tag: "高精度需求",
    problem: "原有齿轮精度不足（8级），噪音大，导致产线频繁停机，故障率高达15%",
    solution: "定制5级精度斜齿轮，优化齿形设计，采用渗碳淬火工艺，严格控制加工公差±0.005mm",
    result: "噪音降低35%，产线故障率降至1%以下，齿轮寿命提升2倍",
    feedback: "新齿轮稳定性远超预期，产线效率提升20%，非常满意！"
  },
  {
    id: 2,
    industry: "某减速机生产企业",
    tag: "交期/批量问题",
    problem: "批量供货交期不稳定（延迟率30%），产品一致性差，影响客户口碑",
    solution: "启用自动化生产线，建立全流程质检体系，优化供应链，制定专属交付计划",
    result: "交期准时率100%，产品合格率99.8%，长期稳定供货，客户复购率提升50%",
    feedback: "交期和品质都有了质的提升，解决了我们的核心痛点，值得长期合作！"
  },
  {
    id: 3,
    industry: "某工程机械厂家",
    tag: "耐磨/寿命问题",
    problem: "齿轮在恶劣工况下耐磨性能不足，平均使用寿命仅3个月，维护成本高",
    solution: "选用优质20CrMnTi合金钢，采用深层渗碳淬火工艺，优化热处理参数，硬度达HRC60",
    result: "齿轮使用寿命提升至8个月以上，维护成本降低60%，客户综合成本下降40%",
    feedback: "耐磨性能大幅提升，极大降低了我们的售后成本，合作非常愉快！"
  }
]
</script>

<style scoped>
.cases-page {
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
.cases-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 30px;
}
.case-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
  position: relative;
}
.case-card::before {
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
.case-card:hover::before {
  height: 100%;
}
.case-card > * {
  position: relative;
  z-index: 1;
}
.case-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.case-header {
  background-color: #1e3a8a;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.case-industry {
  color: white;
  font-weight: bold;
  font-size: 16px;
}
.case-tag {
  background-color: #ff6700;
  color: white;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
}
.case-body {
  padding: 20px;
}
.case-title {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
}
.case-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}
.content-item h4 {
  color: #1e3a8a;
  margin-bottom: 5px;
  font-size: 16px;
}
.content-item p {
  color: #666;
  line-height: 1.6;
}
.result {
  color: #ff6700;
  font-weight: bold;
}
.consult-btn {
  display: block;
  text-align: center;
  background-color: #ff6700;
  color: white;
  padding: 12px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s;
}
.consult-btn:hover {
  background-color: #e55a00;
}

@media (max-width: 768px) {
  .cases-page {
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
  .cases-container {
    gap: 20px;
  }
  .case-header {
    padding: 12px 16px;
    flex-wrap: wrap;
    gap: 8px;
  }
  .case-industry {
    font-size: 14px;
    width: 100%;
  }
  .case-body {
    padding: 16px;
  }
  .case-title {
    font-size: 16px;
    margin-bottom: 16px;
  }
  .content-item h4 {
    font-size: 14px;
  }
  .content-item p {
    font-size: 14px;
  }
  .consult-btn {
    min-height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  /* 移动端取消颜色渲染效果 */
  .case-card::before {
    display: none;
  }
  .case-card:hover {
    transform: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
}
</style>