<template>
  <div class="contact">
    <div class="contact-container">
      <h1 class="page-title">联系我们</h1>
      <div class="contact-content">
        <!-- 联系方式 -->
        <div class="contact-info">
          <h2 class="info-title">快速联系</h2>
          <div class="info-list">
            <div class="info-item">
              <Icon :icon="phoneFill" class="info-icon" />
              <div>
                <p class="label">咨询电话</p>
                <a href="tel:13870900650" class="value">13870900650</a>
                <p class="tip">经验工程师一对一对接，快速响应</p>
              </div>
            </div>
            <div class="info-item">
              <Icon :icon="wechatLogoFill" class="info-icon" />
              <div>
                <p class="label">微信咨询</p>
                <img src="/src/assets/微信二维码.png" alt="微信二维码" class="qr-img" />
              </div>
            </div>
            <div class="info-item">
              <Icon :icon="mapPinFill" class="info-icon" />
              <div>
                <p class="label">工厂地址</p>
                <span class="value">江西省南昌市新建区乐化镇</span>
              </div>
            </div>
            <div class="info-item">
              <!-- 用 envelope-fill 替代 mail-fill -->
              <Icon :icon="envelopeFill" class="info-icon" />
              <div>
                <p class="label">邮箱咨询</p>
                <a href="mailto:contact@gear-manu.com" class="value">contact@gear-manu.com</a>
                <p class="tip">24小时内回复</p>
              </div>
            </div>
          </div>
        </div>
        <!-- 咨询表单 -->
        <div class="contact-form">
          <h2 class="form-title">填写需求，快速响应，获取精准报价</h2>
          <form @submit.prevent="submitForm">
            <div class="form-row">
              <div class="form-item">
                <label for="name">称呼 <span class="required">*</span></label>
                <input
                    type="text"
                    id="name"
                    v-model="formData.name"
                    placeholder="请输入您的称呼"
                    required
                />
              </div>
              <div class="form-item">
                <label for="phone">手机号 <span class="required">*</span></label>
                <input
                    type="tel"
                    id="phone"
                    v-model="formData.phone"
                    placeholder="请输入您的手机号"
                    required
                />
              </div>
            </div>
            <div class="form-item">
              <label for="product">需求产品类型</label>
              <select id="product" v-model="formData.productType">
                <option value="">请选择产品类型</option>
                <option value="直齿轮">直齿轮</option>
                <option value="斜齿轮">斜齿轮</option>
                <option value="非标定制">非标定制齿轮</option>
                <option value="其他">其他</option>
              </select>
            </div>
            <div class="form-item">
              <label for="demand">具体需求描述</label>
              <textarea
                  id="demand"
                  v-model="formData.demand"
                  placeholder="请详细描述您的齿轮需求（如规格、精度、数量、交期等）"
                  rows="6"
              ></textarea>
            </div>
            <button type="submit" class="submit-btn">提交需求</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 1. 引入离线版 Icon 组件
import { Icon } from '@iconify/vue/dist/offline'
// 2. 修正图标导入（替换 mail-fill 为 envelope-fill）
import phoneFill from '@iconify-icons/ph/phone-fill'
import wechatLogoFill from '@iconify-icons/ph/wechat-logo-fill'
import mapPinFill from '@iconify-icons/ph/map-pin-fill'
import envelopeFill from '@iconify-icons/ph/envelope-fill' // 正确的邮箱图标

import { useContactStore } from '../stores/contact'
import { ref } from 'vue'
// 扩展表单类型
interface ExtendedContactForm {
  name: string
  phone: string
  productType: string
  demand: string
}

// 获取存储的表单数据
const contactStore = useContactStore()
// 扩展表单数据
const formData = ref<ExtendedContactForm>({
  name: '',
  phone: '',
  productType: '',
  demand: ''
})

// 提交表单
const submitForm = async () => {
  // 同步到pinia
  contactStore.formData.name = formData.value.name
  contactStore.formData.phone = formData.value.phone
  contactStore.formData.demand = `${formData.value.productType} - ${formData.value.demand}`

  // 提交
  if (await contactStore.submitForm()) {
    // 重置扩展表单
    formData.value = {
      name: '',
      phone: '',
      productType: '',
      demand: ''
    }
  }
}
</script>

<style scoped>
.contact {
  padding: 50px 0;
  background-color: #f8fafc;
}
.contact-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.page-title {
  font-size: 36px;
  color: #1e3a8a;
  margin-bottom: 50px;
  text-align: center;
}
.contact-content {
  display: flex;
  gap: 50px;
  background-color: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
}

/* 联系方式样式 */
.contact-info {
  flex: 1;
}
.info-title {
  font-size: 24px;
  color: #1e3a8a;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #ff6700;
}
.info-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.info-item {
  display: flex;
  gap: 20px;
}
.info-icon {
  font-size: 32px;
  color: #ff6700;
  margin-top: 5px;
}
.label {
  font-size: 14px;
  color: #999;
  margin: 0 0 5px;
}
.value {
  font-size: 18px;
  color: #333;
  font-weight: bold;
  text-decoration: none;
}
.tip {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}
.qr-img {
  width: 100px;
  height: 100px;
  margin-top: 10px;
  border: 1px solid #eee;
  padding: 5px;
}
.map-link {
  display: inline-block;
  margin-top: 10px;
  color: #1e3a8a;
  text-decoration: none;
  font-size: 14px;
}

/* 表单样式 */
.contact-form {
  flex: 1.5;
}
.form-title {
  font-size: 24px;
  color: #1e3a8a;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #ff6700;
}
.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}
.form-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}
.form-item label {
  font-size: 16px;
  color: #333;
}
.required {
  color: #ff6700;
}
.form-item input, .form-item select, .form-item textarea {
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  color: #333;
}
.submit-btn {
  width: 100%;
  background-color: #ff6700;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 5px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 10px;
  box-sizing: border-box;
  overflow: visible;
  white-space: nowrap;
  text-overflow: clip;
}
.submit-btn:hover {
  background-color: #e55a00;
}

/* 响应式适配 */
@media (max-width: 768px) {
  .contact {
    padding: 30px 0 50px;
  }
  .contact-container {
    padding: 0 16px;
  }
  .page-title {
    font-size: 26px;
    margin-bottom: 32px;
  }
  .contact-content {
    flex-direction: column;
    padding: 24px 20px;
    gap: 36px;
    border-radius: 12px;
  }
  .contact-info {
    text-align: center;
  }
  .info-title,
  .form-title {
    font-size: 20px;
    margin-bottom: 20px;
    text-align: center;
  }
  .info-list {
    gap: 28px;
    align-items: center;
  }
  .info-item {
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
  }
  .info-icon {
    font-size: 28px;
  }
  .value {
    font-size: 16px;
  }
  .qr-img {
    width: 80px;
    height: 80px;
    display: block;
    margin: 8px auto 0;
  }
  .map-link {
    margin-top: 8px;
  }
  .contact-form {
    width: 100%;
  }
  .form-row {
    flex-direction: column;
    gap: 20px;
    margin-bottom: 16px;
  }
  .form-item input,
  .form-item select,
  .form-item textarea {
    padding: 12px 14px;
    font-size: 16px;
  }
  .submit-btn {
    padding: 14px;
    font-size: 17px;
    min-height: 50px;
  }
}
</style>