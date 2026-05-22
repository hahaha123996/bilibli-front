<template>
  <a-layout class="admin-layout">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
    >
      <div class="logo">
        <img src="@/assets/logo.png" alt="logo">
        <span v-show="!collapsed">后台管理</span>
      </div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        theme="dark"
        mode="inline"
      >
        <a-menu-item key="/admin/dashboard">
          <dashboard-outlined />
          <span>控制台</span>
        </a-menu-item>
        <a-sub-menu key="video">
          <template #title>
            <video-camera-outlined />
            <span>视频管理</span>
          </template>
          <a-menu-item key="/admin/video/list">视频列表</a-menu-item>
          <a-menu-item key="/admin/video/audit">视频审核</a-menu-item>
          <a-menu-item key="/admin/video/category">分类管理</a-menu-item>
        </a-sub-menu>
        <a-menu-item key="/admin/user">
          <user-outlined />
          <span>用户管理</span>
        </a-menu-item>
        <a-menu-item key="/admin/permission">
          <safety-outlined />
          <span>权限管理</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    
    <a-layout>
      <a-layout-header class="header">
        <menu-unfold-outlined
          v-if="collapsed"
          class="trigger"
          @click="() => (collapsed = !collapsed)"
        />
        <menu-fold-outlined
          v-else
          class="trigger"
          @click="() => (collapsed = !collapsed)"
        />
        <div class="header-right">
          <a-dropdown>
            <a class="ant-dropdown-link" @click.prevent>
              {{ username }}
              <down-outlined />
            </a>
            <template #overlay>
              <a-menu>
                <a-menu-item key="profile">
                  <user-outlined />
                  个人中心
                </a-menu-item>
                <a-menu-item key="logout" @click="handleLogout">
                  <logout-outlined />
                  退出登录
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
      </a-layout-header>
      
      <a-layout-content class="content">
        <router-view></router-view>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import {
  DashboardOutlined,
  VideoCameraOutlined,
  UserOutlined,
  SafetyOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  DownOutlined,
  LogoutOutlined
} from '@ant-design/icons-vue'

export default {
  name: 'AdminLayout',
  components: {
    DashboardOutlined,
    VideoCameraOutlined,
    UserOutlined,
    SafetyOutlined,
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    DownOutlined,
    LogoutOutlined
  },
  setup() {
    const collapsed = ref(false)
    const router = useRouter()
    const route = useRoute()
    const userStore = useUserStore()

    const selectedKeys = computed(() => [route.path])
    const username = computed(() => userStore.username)

    const handleLogout = async () => {
      await userStore.logout()
      router.push('/login')
    }

    return {
      collapsed,
      selectedKeys,
      username,
      handleLogout
    }
  }
}
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}

.logo {
  height: 32px;
  margin: 16px;
  display: flex;
  align-items: center;
  color: white;
}

.logo img {
  height: 32px;
  margin-right: 8px;
}

.header {
  background: #fff;
  padding: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trigger {
  padding: 0 24px;
  font-size: 18px;
  cursor: pointer;
  transition: color 0.3s;
}

.trigger:hover {
  color: #1890ff;
}

.header-right {
  padding-right: 24px;
}

.content {
  margin: 24px;
  background: #fff;
  min-height: 280px;
}
</style> 