<template>
  <div class="about-page">
    <div class="page-header">
      <h1>关于我们</h1>
      <p>专注齿轮加工 · 设备专业 · 工程师团队经验丰富 · 快速响应</p>
    </div>

    <!-- 公司简介 -->
    <div class="company-intro">
      <div class="intro-content">
        <h2 class="section-title">公司简介</h2>
        <p class="intro-text">
          南昌万成机电制造有限公司：专注精密齿轮加工，助力设备传动创新
        </p>
        <p class="intro-text">
          南昌万成机电制造有限公司植根于历史名城南昌，是一家专注于齿轮定制与精密加工的专业生产厂。核心工程师团队源自原南昌齿轮厂，传承了老牌齿轮企业的深厚技术底蕴与精益求精的工匠精神。
        </p>
        <p class="intro-text">
          我厂具备从小批量试制到中大批量生产的全流程交付能力，尤其擅长应对多规格、高精度、定制化的齿轮需求。配备先进数控齿轮加工及热处理设备，并依托温泽、蔡司等精密测量仪器进行全程质量监控，确保齿形精度与性能稳定。
        </p>
        <p class="intro-text">
          主营业务：专注直齿轮、斜齿轮、蜗轮蜗杆、链轮、齿轮轴及各类非标齿轮的来图来样加工。
        </p>
        <p class="intro-text">
          加工范围：齿轮模数覆盖0.5-20mm，最大直径可达2米，精度最高可达GB6级。
        </p>
        <p class="intro-text">
          质量体系：已通过ISO9001质量管理体系认证，确保过程可控、质量可靠。
        </p>
        <p class="intro-text">
          产品广泛应用于自动化设备、减速机、工程机械、输送设备等领域。我们坚持"工程师全程对接"的服务模式，从图纸评估、工艺优化到生产交付，提供一对一技术沟通，确保您的需求被准确理解，交期清晰可控。
        </p>
        <p class="intro-text">
          目前，我们已为全国众多设备厂商提供稳定耐用的齿轮配套服务，并出口至东南亚、欧洲等市场。我们将继续秉持"技术为基、信誉为重"的理念，力求以专业的齿轮解决方案，成为您在传动领域最值得信赖的合作伙伴。
        </p>
      </div>
      <div class="intro-img">
        <img src="/src/assets/简介.jpg" alt="公司全景" />
      </div>
    </div>

    <!-- 发展历程 -->
    <div class="development">
      <h2 class="section-title">发展历程</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-year">2010</div>
          <div class="timeline-content">
            <h3 class="timeline-title">公司成立</h3>
            <p class="timeline-desc">在南昌成立，专注于齿轮加工领域，初期主要为本地企业提供齿轮配套服务</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-year">2015</div>
          <div class="timeline-content">
            <h3 class="timeline-title">设备升级</h3>
            <p class="timeline-desc">引进数控齿轮加工设备，提升生产效率和加工精度</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-year">2018</div>
          <div class="timeline-content">
            <h3 class="timeline-title">质量体系认证</h3>
            <p class="timeline-desc">通过ISO9001质量管理体系认证，确保产品质量稳定可靠</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-year">2020</div>
          <div class="timeline-content">
            <h3 class="timeline-title">技术突破</h3>
            <p class="timeline-desc">研发非标齿轮定制技术，拓展业务范围</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-year">2023</div>
          <div class="timeline-content">
            <h3 class="timeline-title">市场拓展</h3>
            <p class="timeline-desc">产品出口至东南亚、欧洲等市场，成为多家国际企业的齿轮供应商</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 工厂位置 -->
    <div class="factory-location">
      <h2 class="section-title">工厂位置</h2>
      <div class="location-content">
        <p class="location-text">
          南昌万成机电制造有限公司位于江西省南昌市新建区御湖路88号，交通便利，临近南昌绕城高速和昌九大道，物流配送便捷。
        </p>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 脚本部分
</script>

<style scoped>
.about-page {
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

/* 公司简介 */
.company-intro {
  display: flex;
  gap: 40px;
  margin-bottom: 80px;
  align-items: center;
}
.intro-content {
  flex: 2;
}
.intro-text {
  color: #333;
  line-height: 1.8;
  margin-bottom: 20px;
  font-size: 16px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}
.intro-text:first-child {
  font-weight: bold;
  font-size: 18px;
  color: #1e3a8a;
}
.intro-stats {
  display: flex;
  gap: 30px;
  margin-top: 30px;
  flex-wrap: wrap;
}
.stat-item {
  text-align: center;
}
.stat-num {
  display: block;
  font-size: 32px;
  color: #ff6700;
  font-weight: bold;
  margin-bottom: 5px;
}
.stat-desc {
  color: #666;
  font-size: 16px;
}
.intro-img {
  flex: 1;
}
.intro-img img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 发展历程 */
.development {
  margin-bottom: 80px;
}
.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}
.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background-color: #ff6700;
}
.timeline-item {
  display: flex;
  margin-bottom: 40px;
  position: relative;
}
.timeline-item:nth-child(even) {
  flex-direction: row-reverse;
}
.timeline-year {
  width: 50%;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  color: #1e3a8a;
  padding-right: 40px;
}
.timeline-item:nth-child(even) .timeline-year {
  padding-right: 0;
  padding-left: 40px;
}
.timeline-content {
  width: 50%;
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
.timeline-title {
  font-size: 20px;
  color: #1e3a8a;
  margin-bottom: 10px;
}
.timeline-desc {
  color: #666;
  line-height: 1.6;
}

/* 团队介绍 */
.team {
  margin-bottom: 40px;
}
.team-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
}
.team-item {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  text-align: center;
  padding-bottom: 20px;
}
.team-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  margin-bottom: 15px;
}
.team-name {
  font-size: 22px;
  color: #1e3a8a;
  margin-bottom: 5px;
}
.team-position {
  color: #ff6700;
  font-weight: bold;
  margin-bottom: 10px;
}
.team-desc {
  color: #666;
  padding: 0 15px;
  line-height: 1.6;
}

/* 工厂位置 */
.factory-location {
  margin-bottom: 80px;
}
.location-content {
  max-width: 1000px;
  margin: 0 auto;
}
.location-text {
  color: #666;
  line-height: 1.8;
  margin-bottom: 20px;
  font-size: 16px;
}
.location-map {
  margin-top: 30px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.map-placeholder {
  width: 100%;
  height: 300px;
  background-color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 18px;
}

/* 响应式 */
@media (max-width: 768px) {
  .about-page {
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
  .company-intro {
    flex-direction: column;
    gap: 24px;
    margin-bottom: 50px;
  }
  .intro-text {
    font-size: 15px;
  }
  .intro-stats {
    gap: 20px;
    margin-top: 24px;
  }
  .stat-item {
    width: calc(50% - 10px);
  }
  .stat-num {
    font-size: 26px;
  }
  .stat-desc {
    font-size: 14px;
  }
  .development {
    margin-bottom: 50px;
  }
  .section-title {
    font-size: 22px;
    margin-bottom: 20px;
  }
  .timeline::before {
    left: 16px;
  }
  .timeline-item {
    flex-direction: column;
    margin-bottom: 28px;
  }
  .timeline-item:nth-child(even) {
    flex-direction: column;
  }
  .timeline-year {
    width: 100%;
    text-align: left;
    padding-left: 44px;
    padding-right: 0;
    margin-bottom: 8px;
    font-size: 20px;
  }
  .timeline-item:nth-child(even) .timeline-year {
    padding-left: 44px;
  }
  .timeline-content {
    width: 100%;
    margin-left: 44px;
    padding: 16px;
  }
  .timeline-title {
    font-size: 17px;
  }
  .team {
    margin-bottom: 30px;
  }
  .team-list {
    gap: 20px;
  }
  .team-item {
    padding-bottom: 16px;
  }
  .team-img {
    height: 200px;
  }
  .team-name {
    font-size: 18px;
  }
  .team-desc {
    font-size: 14px;
    padding: 0 12px;
  }
  .factory-location {
    margin-bottom: 50px;
  }
  .location-text {
    font-size: 15px;
  }
  .map-placeholder {
    height: 200px;
    font-size: 16px;
  }
}
</style>