<template>
  <footer class="footer-contact">
    <div class="footer-container">
      <!-- 联系方式 -->
      <div class="contact-info">
        <div class="info-item">
          <Icon :icon="phoneFill" class="info-icon" />
          <div>
            <p class="label">咨询电话</p>
            <a href="tel:13870900650" class="value">13870900650</a>
          </div>
        </div>
        <div class="info-item">
          <Icon :icon="wechatLogoFill" class="info-icon" />
          <div>
            <p class="label">微信咨询</p>
            <span class="value">H13870900650</span>
          </div>
        </div>
        <div class="info-item">
          <Icon :icon="mapPinFill" class="info-icon" />
          <div>
            <p class="label">工厂地址</p>
            <span class="value">江西省南昌市新建区乐化镇</span>
          </div>
        </div>
      </div>
      <!-- 版权信息 -->
      <div class="copyright">
        <p>© 2026 南昌万成机电制造有限公司 版权所有 | 赣ICP备2026002960号-1</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue/dist/offline'
import phoneFill from '@iconify-icons/ph/phone-fill'
import wechatLogoFill from '@iconify-icons/ph/wechat-logo-fill'
import mapPinFill from '@iconify-icons/ph/map-pin-fill'
</script>

<style scoped>
.footer-contact {
  background-color: #1e3a8a;
  color: white;
  padding: 40px 0 20px;
  padding-bottom: max(20px, calc(20px + env(safe-area-inset-bottom)));
  margin-top: 50px;
}
.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.contact-info {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}
.info-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}
.info-icon {
  font-size: 24px;
  color: #ff6700;
  margin-top: 2px;
}
.label {
  font-size: 14px;
  color: #ccc;
  margin: 0 0 5px;
}
.value {
  font-size: 16px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}
.copyright {
  text-align: center;
  font-size: 14px;
  color: #ccc;
}
/* 响应式 */
@media (max-width: 768px) {
  .footer-contact {
    margin-top: 40px;
    padding: 32px 0 20px;
    padding-bottom: max(20px, calc(20px + env(safe-area-inset-bottom)));
  }
  .footer-container {
    padding: 0 16px;
  }
  .contact-info {
    flex-direction: column;
    align-items: center;
    gap: 24px;
    margin-bottom: 24px;
    padding-bottom: 24px;
    text-align: center;
  }
  .info-item {
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
  }
  .info-icon {
    font-size: 22px;
  }
  .label {
    font-size: 13px;
  }
  .value {
    font-size: 15px;
  }
  .copyright {
    font-size: 12px;
    line-height: 1.6;
  }
  .copyright p {
    margin: 0;
    padding: 0 8px;
  }
}
</style>