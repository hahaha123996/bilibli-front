import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './router/permission'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import { permission } from './directives/permission'
import { useThemeStore } from '@/store/modules/theme'

// 开发环境下加载 mock
if (process.env.NODE_ENV === 'development') {
  const mock = await import('../mock/video.js')
  await mock.default // 确保 mock 数据加载完成
}

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(Antd)

// 注册权限指令
app.directive('permission', permission)

// 初始化主题
const themeStore = useThemeStore(pinia)
const savedTheme = localStorage.getItem('theme')
if (savedTheme) {
  themeStore.changeTheme(savedTheme)
}

app.mount('#app') 