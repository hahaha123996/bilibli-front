<template>
  <div class="home-page">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="logo">
        <img src="@/assets/logo.png" alt="Logo" />
        <span>VideoSite</span>
      </div>
      <nav class="nav">
        <a-menu mode="horizontal" :selectedKeys="[selectedKey]">
          <a-menu-item key="home" @click="navigate('home')">首页</a-menu-item>
          <a-menu-item key="trending" @click="navigate('trending')">热门</a-menu-item>
          <a-menu-item key="categories" @click="navigate('categories')">分类</a-menu-item>
          <a-menu-item key="live" @click="navigate('live')">直播</a-menu-item>
        </a-menu>
      </nav>
      <div class="search-bar">
        <a-input-search placeholder="搜索视频" style="width: 200px" />
      </div>
      <div class="user-actions">
        <a-button type="link">登录</a-button>
        <a-button type="primary">注册</a-button>
      </div>
    </header>

    <!-- 主体内容 -->
    <main class="main-content">
      <div class="video-list">
        <a-row :gutter="16">
          <a-col :span="6" v-for="video in videos" :key="video.id">
            <a-card :hoverable="true" class="video-card">
              <img :src="video.coverUrl" class="video-cover" />
              <div class="video-info">
                <h3 class="video-title">{{ video.title }}</h3>
                <p class="video-uploader">{{ video.uploader }}</p>
                <div class="video-stats">
                  <span><eye-outlined /> {{ video.views }}</span>
                  <span><like-outlined /> {{ video.likes }}</span>
                </div>
              </div>
            </a-card>
          </a-col>
        </a-row>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { EyeOutlined, LikeOutlined } from '@ant-design/icons-vue'

const selectedKey = ref('home')
const videos = ref([
  {
    id: 1,
    title: 'Vue3 教程',
    coverUrl: 'https://picsum.photos/300/200',
    uploader: '张三',
    views: 12890,
    likes: 2341
  },
  // ... 更多视频数据
])

const navigate = (key) => {
  selectedKey.value = key
  // 跳转逻辑
}
</script>

<style scoped>
.home-page {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .logo {
      display: flex;
      align-items: center;

      img {
        width: 32px;
        height: 32px;
        margin-right: 8px;
      }

      span {
        font-size: 18px;
        font-weight: bold;
        color: #1890ff;
      }
    }

    .nav {
      flex: 1;
      margin-left: 24px;

      .ant-menu {
        border-bottom: none;
      }
    }

    .search-bar {
      margin-right: 24px;
    }

    .user-actions {
      display: flex;
      align-items: center;

      .ant-btn {
        margin-left: 8px;
      }
    }
  }

  .main-content {
    padding: 24px;
    background: #f0f2f5;

    .video-list {
      .video-card {
        .video-cover {
          width: 100%;
          height: 150px;
          object-fit: cover;
          border-radius: 4px;
        }

        .video-info {
          padding: 8px 0;

          .video-title {
            font-size: 16px;
            font-weight: 500;
            margin-bottom: 4px;
          }

          .video-uploader {
            font-size: 12px;
            color: rgba(0, 0, 0, 0.45);
            margin-bottom: 8px;
          }

          .video-stats {
            font-size: 12px;
            color: rgba(0, 0, 0, 0.65);

            span {
              margin-right: 16px;

              .anticon {
                margin-right: 4px;
              }
            }
          }
        }
      }
    }
  }
}
</style> 