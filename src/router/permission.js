import router from './index'
import { useUserStore } from '@/store/modules/user'
import { message } from 'ant-design-vue'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login', '/404']

router.beforeEach(async (to, from, next) => {
  NProgress.start()
  
  const userStore = useUserStore()
  const hasToken = userStore.token

  if (hasToken) {
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      const hasUserInfo = userStore.userInfo
      
      try {
        if (!hasUserInfo) {
          await userStore.getUserInfo()
        }
        
        // 检查权限
        if (to.meta.permissions) {
          // 超级管理员拥有所有权限
          const isAdmin = userStore.permissions.includes('admin')
          const hasPermission = isAdmin || userStore.permissions.some(
            permission => to.meta.permissions.includes(permission)
          )
          
          if (!hasPermission) {
            message.error('没有访问权限')
            next('/403')
            return
          }
        }
        
        next()
      } catch (error) {
        await userStore.resetState()
        message.error(error.message || '验证失败，请重新登录')
        next(`/login?redirect=${to.path}`)
        NProgress.done()
      }
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  NProgress.done()
}) 