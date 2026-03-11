<template>
  <div class="float-consult">
    <!-- 悬浮按钮 -->
    <div class="float-btn" @click="showPanel = !showPanel">
      <Icon :icon="phoneCallFill" class="icon" />
      <span class="btn-text">立即咨询</span>
    </div>
    <!-- 咨询面板 -->
    <div class="consult-panel" v-show="showPanel">
      <div class="panel-header">
        <h3>一对一工程师对接</h3>
        <span class="close" @click="showPanel = false">×</span>
      </div>
      <div class="panel-body">
        <div class="contact-info">
          <p><Icon :icon="phoneFill" class="info-icon" /> 咨询电话：<a href="tel:13870900650">13870900650</a></p>
          <div class="wechat">
            <p><Icon :icon="wechatLogoFill" class="info-icon" /> 微信咨询：</p>
            <img src="/src/assets/微信二维码.png" alt="微信二维码" class="qr-img" />
          </div>
        </div>
        <!-- 简易表单 -->
        <form class="consult-form" @submit.prevent="submitForm">
          <div class="form-item">
            <label>称呼：</label>
            <input type="text" v-model="formData.name" placeholder="请输入您的称呼" required />
          </div>
          <div class="form-item">
            <label>电话：</label>
            <input type="tel" v-model="formData.phone" placeholder="请输入您的手机号" required />
          </div>
          <div class="form-item">
            <label>需求：</label>
            <textarea v-model="formData.demand" placeholder="请简要描述您的齿轮需求"></textarea>
          </div>
          <button type="submit" class="submit-btn">获取报价方案</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue/dist/offline'
import phoneCallFill from '@iconify-icons/ph/phone-call-fill'
import phoneFill from '@iconify-icons/ph/phone-fill'
import wechatLogoFill from '@iconify-icons/ph/wechat-logo-fill'
import { useContactStore } from '../stores/contact'

// 控制面板显示/隐藏
const showPanel = ref(false)
// 获取表单数据
const contactStore = useContactStore()
const formData = contactStore.formData
// 提交表单
const submitForm = () => {
  contactStore.submitForm()
  showPanel.value = false
}
</script>

<style scoped>
/* 悬浮按钮：桌面端 */
.float-consult {
  position: fixed;
  right: 30px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 9999;
}
.float-btn {
  width: 60px;
  height: 60px;
  min-width: 60px;
  min-height: 60px;
  background-color: #ff6700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(255, 103, 0, 0.5);
  position: relative;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.icon {
  font-size: 24px;
  color: white;
}
.btn-text {
  position: absolute;
  left: -120px;
  top: 50%;
  transform: translateY(-50%);
  background-color: #ff6700;
  color: white;
  padding: 8px 15px;
  border-radius: 30px;
  font-size: 14px;
  display: none;
}
.float-btn:hover .btn-text {
  display: block;
}

/* 咨询面板：桌面端 */
.consult-panel {
  width: 300px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  position: absolute;
  right: 70px;
  top: 50%;
  transform: translateY(-50%);
}
.panel-header {
  background-color: #1e3a8a;
  color: white;
  padding: 15px 48px 15px 15px;
  border-radius: 10px 10px 0 0;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}
.panel-header h3 {
  text-align: center;
  flex: 1;
  margin: 0;
}
.close {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 24px;
  cursor: pointer;
  padding: 4px;
  line-height: 1;
  -webkit-tap-highlight-color: transparent;
  min-width: 32px;
  min-height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.panel-body {
  padding: 20px;
}
.contact-info {
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
  text-align: center;
}
.contact-info p {
  margin: 10px 0;
  font-size: 14px;
}
.info-icon {
  color: #ff6700;
  margin-right: 5px;
}
.contact-info a {
  color: #1e3a8a;
  text-decoration: none;
  font-weight: bold;
}
.wechat {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}
.qr-img {
  width: 80px;
  height: 80px;
}
.consult-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.form-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.form-item label {
  font-size: 14px;
  color: #333;
}
.form-item input,
.form-item textarea {
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}
.submit-btn {
  background-color: #ff6700;
  color: white;
  border: none;
  padding: 14px 12px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  font-size: 16px;
  transition: background-color 0.3s;
  min-height: 48px;
  box-sizing: border-box;
  overflow: visible;
  white-space: nowrap;
  text-overflow: clip;
}
.submit-btn:hover {
  background-color: #e55a00;
}

/* 移动端：悬浮按钮移到底部右侧，面板全屏 */
@media (max-width: 768px) {
  .float-consult {
    right: max(16px, env(safe-area-inset-right));
    bottom: max(20px, calc(20px + env(safe-area-inset-bottom)));
    top: auto;
    transform: none;
  }
  .float-btn {
    width: 56px;
    height: 56px;
    min-width: 56px;
    min-height: 56px;
  }
  .icon {
    font-size: 22px;
  }
  .btn-text {
    display: none;
  }
  .consult-panel {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    width: 100%;
    max-height: 100vh;
    max-height: 100dvh;
    border-radius: 0;
    right: auto;
    transform: none;
    display: flex;
    flex-direction: column;
    z-index: 10000;
    overflow: hidden;
  }
  .panel-header {
    border-radius: 0;
    flex-shrink: 0;
    padding: 15px 48px 15px 16px;
  }
  .panel-body {
    flex: 1;
    overflow-y: auto;
    padding: 20px 16px;
    padding-bottom: max(20px, env(safe-area-inset-bottom));
  }
  .contact-info p,
  .form-item label {
    font-size: 15px;
  }
  .form-item input,
  .form-item textarea {
    font-size: 16px;
  }
}
</style>