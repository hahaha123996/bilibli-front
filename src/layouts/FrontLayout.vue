<template>
  <div class="front-layout">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-content">
        <div class="left">
          <router-link to="/" class="logo">
            <img src="@/assets/logo.png" alt="logo">
          </router-link>
          <nav class="main-nav">
            <router-link to="/">首页</router-link>
            <router-link to="/popular">番剧</router-link>
            <router-link to="/live">直播</router-link>
            <router-link to="/game">游戏中心</router-link>
            <router-link to="/manga">漫画</router-link>
            <router-link to="/download">下载客户端</router-link>
          </nav>
        </div>
        
        <div class="right">
          <a-input-search
            v-model:value="searchText"
            placeholder="搜索视频、番剧、UP主或AV号"
            style="width: 300px"
            @search="onSearch"
          >
            <template #prefix>
              <search-outlined />
            </template>
          </a-input-search>
          
          <div class="user-area">
            <router-link to="/upload" class="upload-btn">
              <upload-outlined />投稿
            </router-link>
            
            <template v-if="isLoggedIn">
              <a-dropdown>
                <a-avatar :src="userAvatar" />
                <template #overlay>
                  <a-menu>
                    <a-menu-item key="profile">
                      <router-link to="/user/profile">个人中心</router-link>
                    </a-menu-item>
                    <a-menu-item key="settings">
                      <router-link to="/user/settings">设置</router-link>
                    </a-menu-item>
                    <a-menu-item key="logout" @click="handleLogout">
                      退出登录
                    </a-menu-item>
                  </a-menu>
                </template>
              </a-dropdown>
              
              <a-badge :count="messageCount" class="message-badge">
                <bell-outlined class="icon" @click="goToMessage" />
              </a-badge>
              
              <a-badge :count="dynamicCount" class="dynamic-badge">
                <notification-outlined class="icon" @click="goToDynamic" />
              </a-badge>
              
              <star-outlined class="icon" @click="goToFavorite" />
              <history-outlined class="icon" @click="goToHistory" />
            </template>
            <template v-else>
              <a-button type="primary" @click="goToLogin">登录</a-button>
            </template>
          </div>
        </div>
      </div>
    </header>

    <!-- 二级导航栏 -->
    <div class="sub-nav">
      <div class="sub-nav-content">
        <div class="channel-menu">
          <router-link to="/channel/hot">热门</router-link>
          <router-link to="/channel/anime">动画</router-link>
          <router-link to="/channel/music">音乐</router-link>
          <router-link to="/channel/dance">舞蹈</router-link>
          <router-link to="/channel/game">游戏</router-link>
          <router-link to="/channel/knowledge">知识</router-link>
          <router-link to="/channel/tech">科技</router-link>
          <router-link to="/channel/sports">运动</router-link>
          <router-link to="/channel/car">汽车</router-link>
          <router-link to="/channel/life">生活</router-link>
          <router-link to="/channel/food">美食</router-link>
          <router-link to="/channel/animal">动物圈</router-link>
          <a-dropdown>
            <a>更多 <down-outlined /></a>
            <template #overlay>
              <a-menu>
                <a-menu-item key="1">
                  <router-link to="/channel/fashion">时尚</router-link>
                </a-menu-item>
                <a-menu-item key="2">
                  <router-link to="/channel/entertainment">娱乐</router-link>
                </a-menu-item>
                <a-menu-item key="3">
                  <router-link to="/channel/movie">影视</router-link>
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
        
        <div class="channel-options">
          <router-link to="/live">直播</router-link>
          <router-link to="/courses">课堂</router-link>
          <router-link to="/blackboard">专栏</router-link>
          <router-link to="/activity">活动</router-link>
          <router-link to="/square">社区中心</router-link>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { getUnreadCount, getDynamicCount } from '@/api/notification'
import {
  SearchOutlined,
  UploadOutlined,
  BellOutlined,
  NotificationOutlined,
  StarOutlined,
  HistoryOutlined,
  DownOutlined
} from '@ant-design/icons-vue'

export default {
  name: 'FrontLayout',
  components: {
    SearchOutlined,
    UploadOutlined,
    BellOutlined,
    NotificationOutlined,
    StarOutlined,
    HistoryOutlined,
    DownOutlined
  },
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    const searchText = ref('')
    
    const isLoggedIn = computed(() => userStore.isLoggedIn)
    const userAvatar = computed(() => userStore.avatar)
    const messageCount = ref(0)
    const dynamicCount = ref(0)

    const onSearch = (value) => {
      router.push({
        path: '/search',
        query: { keyword: value }
      })
    }

    const handleLogout = async () => {
      await userStore.logout()
      router.push('/login')
    }

    const goToLogin = () => {
      router.push('/login')
    }

    const goToMessage = () => {
      router.push('/message')
    }

    const goToDynamic = () => {
      router.push('/dynamic')
    }

    const goToFavorite = () => {
      router.push('/favorite')
    }

    const goToHistory = () => {
      router.push('/history')
    }

    // 获取未读消息数量
    const fetchMessageCount = async () => {
      try {
        const { data } = await getUnreadCount()
        messageCount.value = data.count
      } catch (error) {
        console.error('获取未读消息数量失败:', error)
      }
    }

    // 获取动态消息数量
    const fetchDynamicCount = async () => {
      try {
        const { data } = await getDynamicCount()
        dynamicCount.value = data.count
      } catch (error) {
        console.error('获取动态消息数量失败:', error)
      }
    }

    // 组件挂载时获取消息数量
    onMounted(() => {
      if (isLoggedIn.value) {
        fetchMessageCount()
        fetchDynamicCount()
      }
    })

    return {
      searchText,
      isLoggedIn,
      userAvatar,
      messageCount,
      dynamicCount,
      onSearch,
      handleLogout,
      goToLogin,
      goToMessage,
      goToDynamic,
      goToFavorite,
      goToHistory,
      fetchMessageCount,
      fetchDynamicCount
    }
  }
}
</script>

<style scoped>
.front-layout {
  min-height: 100vh;
  background: #f6f7f8;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  z-index: 1000;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
}

.left {
  display: flex;
  align-items: center;
}

.logo {
  margin-right: 40px;
}

.logo img {
  height: 40px;
}

.main-nav {
  display: flex;
  gap: 24px;
}

.main-nav a {
  color: #18191c;
  text-decoration: none;
  font-size: 16px;
}

.main-nav a:hover {
  color: #00aeec;
}

.right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.user-area {
  display: flex;
  align-items: center;
  gap: 16px;
}

.upload-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #18191c;
  text-decoration: none;
}

.icon {
  font-size: 20px;
  cursor: pointer;
  color: #18191c;
}

.icon:hover {
  color: #00aeec;
}

.sub-nav {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  height: 48px;
  background: #fff;
  border-bottom: 1px solid #e3e5e7;
  z-index: 999;
}

.sub-nav-content {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
}

.channel-menu {
  display: flex;
  gap: 24px;
  align-items: center;
}

.channel-menu a {
  color: #18191c;
  text-decoration: none;
  font-size: 14px;
}

.channel-menu a:hover {
  color: #00aeec;
}

.channel-options {
  display: flex;
  gap: 24px;
}

.channel-options a {
  color: #18191c;
  text-decoration: none;
  font-size: 14px;
}

.channel-options a:hover {
  color: #00aeec;
}

.main-content {
  margin-top: 112px;
  padding: 20px;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
}

.message-badge,
.dynamic-badge {
  cursor: pointer;
}
</style> 