import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

// 导入页面组件
import Home from '../pages/Home.vue'
import Products from '../pages/Products.vue'
import Industry from '../pages/Industry.vue'
import Cases from '../pages/Cases.vue'
import Strength from '../pages/Strength.vue'
import About from '../pages/About.vue'
import Contact from '../pages/Contact.vue'

const routes: Array<RouteRecordRaw> = [
    { path: '/', name: 'Home', component: Home },
    { path: '/products', name: 'Products', component: Products },
    { path: '/industry', name: 'Industry', component: Industry },
    { path: '/cases', name: 'Cases', component: Cases },
    { path: '/strength', name: 'Strength', component: Strength },
    { path: '/about', name: 'About', component: About },
    { path: '/contact', name: 'Contact', component: Contact },
    { path: '/:pathMatch(.*)*', redirect: '/' } // 404重定向
]

const router = createRouter({
    // 核心修复：强制路由基础路径为/，忽略Vite的BASE_URL
    history: createWebHistory('/'),
    routes,
    // 路由跳转时回到顶部
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router