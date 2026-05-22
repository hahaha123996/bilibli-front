import { createRouter, createWebHistory } from 'vue-router'
import BasicLayout from '@/layouts/BasicLayout.vue'
import FrontLayout from '@/layouts/FrontLayout.vue'

// 前台路由
const frontRoutes = [
  {
    path: '',
    name: 'Home',
    component: () => import('@/views/front/home/index.vue'),
    meta: { title: '首页' }
  },
  {
    path: 'popular',
    name: 'Popular',
    component: () => import('@/views/front/popular/index.vue'),
    meta: { title: '热门' }
  },
  {
    path: 'channel',
    name: 'Channel',
    component: () => import('@/views/front/channel/index.vue'),
    meta: { title: '频道' }
  },
  {
    path: 'live',
    name: 'Live',
    component: () => import('@/views/front/live/index.vue'),
    meta: { title: '直播' }
  },
  {
    path: 'search',
    name: 'Search',
    component: () => import('@/views/front/search/index.vue'),
    meta: { title: '搜索结果' }
  },
  {
    path: 'upload',
    name: 'Upload',
    component: () => import('@/views/front/upload/index.vue'),
    meta: { title: '投稿', requiresAuth: true }
  },
  {
    path: 'user',
    children: [
      {
        path: 'profile',
        name: 'UserProfile',
        component: () => import('@/views/front/user/profile.vue'),
        meta: { title: '个人中心', requiresAuth: true }
      },
      {
        path: 'settings',
        name: 'UserSettings',
        component: () => import('@/views/front/user/settings.vue'),
        meta: { title: '设置', requiresAuth: true }
      }
    ]
  },
  {
    path: 'vip',
    name: 'VIP',
    component: () => import('@/views/vip/index.vue'),
    meta: { title: 'VIP会员' }
  },
  {
    path: 'message',
    name: 'Message',
    component: () => import('@/views/front/message/index.vue'),
    meta: { title: '消息中心', requiresAuth: true }
  },
  {
    path: 'video',
    children: [
      {
        path: '',
        name: 'VideoIndex',
        component: () => import('@/views/front/video/index.vue'),
        meta: { title: '视频' }
      },
      {
        path: 'play/:id',
        name: 'VideoPlay',
        component: () => import('@/views/front/video/play.vue'),
        meta: { title: '视频播放' }
      }
    ]
  }
]

// 后台路由
const adminRoutes = [
  {
    path: 'dashboard',
    name: 'Dashboard',
    component: () => import('@/views/dashboard/index.vue'),
    meta: { title: '控制台' }
  },
  {
    path: 'videos',
    name: 'Videos',
    component: () => import('@/views/videos/list.vue'),
    meta: { title: '视频管理' }
  },
  {
    path: 'videos/audit',
    name: 'VideoAudit',
    component: () => import('@/views/videos/audit.vue'),
    meta: { title: '视频审核' }
  },
  {
    path: 'videos/category',
    name: 'VideoCategory',
    component: () => import('@/views/videos/category.vue'),
    meta: { title: '分类管理' }
  },
  {
    path: 'users',
    name: 'Users',
    component: () => import('@/views/users/list.vue'),
    meta: { title: '用户管理' }
  },
  {
    path: 'permissions',
    name: 'Permissions',
    component: () => import('@/views/permissions/index.vue'),
    meta: { title: '权限管理' }
  }
]

const routes = [
  // 前台路由
  {
    path: '/',
    component: FrontLayout,
    children: frontRoutes
  },

  // 后台路由
  {
    path: '/admin',
    component: BasicLayout,
    redirect: '/admin/dashboard',
    meta: { requiresAuth: true, admin: true },
    children: adminRoutes
  },

  // 登录注册路由
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/register/index.vue'),
    meta: { title: '注册' }
  },

  // 404 路由
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: () => import('@/views/404.vue'),
    meta: { title: '404' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router 