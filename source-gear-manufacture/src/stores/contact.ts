import { defineStore } from 'pinia'
import { ref } from 'vue'

// 定义表单类型
export interface ContactForm {
    name: string
    phone: string
    demand: string
}

// 定义扩展表单类型（包含产品类型）
export interface ExtendedContactForm extends ContactForm {
    productType: string
}

export const useContactStore = defineStore('contact', () => {
    // 咨询表单数据
    const formData = ref<ContactForm>({
        name: '',
        phone: '',
        demand: ''
    })
    
    // 加载状态
    const loading = ref(false)

    // 提交表单（对接后端 API）
    const submitForm = async () => {
        if (!formData.value.name || !formData.value.phone) {
            alert('请填写姓名和手机号！')
            return false
        }
        
        loading.value = true
        
        try {
            // 解析需求字段，提取产品类型和具体需求
            let productType = ''
            let demand = formData.value.demand
            
            if (demand.includes(' - ')) {
                const parts = demand.split(' - ')
                if (parts.length >= 2 && parts[0]) {
                    productType = parts[0]
                    demand = parts.slice(1).join(' - ')
                }
            }
            
            // 准备提交数据
            const submitData = {
                name: formData.value.name,
                phone: formData.value.phone,
                product_type: productType,
                demand: demand
            }
            
            // 调用后端 API
            const response = await fetch('/api/contact/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(submitData)
            })

            const result = await response.json()
            
            if (result.success) {
                alert(result.message || '提交成功！我们的工程师将尽快联系您。')
                // 重置表单
                formData.value = { name: '', phone: '', demand: '' }
                return true
            } else {
                alert(result.message || '提交失败，请稍后重试。')
                return false
            }
        } catch (error) {
            console.error('提交表单失败:', error)
            alert('网络错误，请稍后重试。')
            return false
        } finally {
            loading.value = false
        }
    }

    return { formData, submitForm, loading }
})