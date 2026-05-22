<template>
  <div class="live">
    <!-- 轮播图 -->
    <div class="banner">
      <a-carousel autoplay>
        <div v-for="banner in banners" :key="banner.id" class="banner-item">
          <img :src="banner.imageUrl" :alt="banner.title">
          <div class="banner-content">
            <h2>{{ banner.title }}</h2>
            <p>{{ banner.description }}</p>
          </div>
        </div>
      </a-carousel>
    </div>

    <!-- 分类导航 -->
    <div class="category-nav">
      <a-tabs v-model:activeKey="activeCategory" @change="handleCategoryChange">
        <a-tab-pane key="all" tab="全部">
          <div class="sub-categories">
            <a-space wrap>
              <a-tag
                v-for="category in categories"
                :key="category.id"
                :class="{ active: activeSubCategory === category.id }"
                @click="handleSubCategoryClick(category)"
              >
                {{ category.name }}
              </a-tag>
            </a-space>
          </div>
        </a-tab-pane>
        <a-tab-pane key="following" tab="关注">
          <div class="empty-tip" v-if="!userStore.token">
            <login-outlined />
            <p>登录后查看关注的主播</p>
            <a-button type="primary" @click="$router.push('/login')">
              立即登录
            </a-button>
          </div>
        </a-tab-pane>
      </a-tabs>
    </div>

    <!-- 直播列表 -->
    <div class="live-list">
      <a-row :gutter="[16, 16]">
        <a-col :span="6" v-for="room in liveRooms" :key="room.id">
          <div class="live-card" @click="handleRoomClick(room)">
            <div class="room-cover">
              <img :src="room.coverUrl" :alt="room.title">
              <div class="live-tag">
                <video-camera-outlined /> 直播中
              </div>
              <div class="viewers">
                <user-outlined /> {{ formatNumber(room.viewers) }}
              </div>
            </div>
            <div class="room-info">
              <h3 class="room-title" :title="room.title">{{ room.title }}</h3>
              <div class="streamer-info">
                <a-avatar :size="24" :src="room.streamer.avatar" />
                <span class="streamer-name">{{ room.streamer.name }}</span>
                <a-tag v-if="room.streamer.isVip" color="gold" size="small">VIP</a-tag>
              </div>
              <div class="room-tags">
                <a-tag v-if="room.category" color="blue">{{ room.category }}</a-tag>
                <a-tag v-if="room.isHot" color="red">火爆</a-tag>
              </div>
            </div>
          </div>
        </a-col>
      </a-row>

      <!-- 加载更多 -->
      <div class="load-more" v-if="hasMore">
        <a-button :loading="loading" @click="loadMore">加载更多</a-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import {
  VideoCameraOutlined,
  UserOutlined,
  LoginOutlined
} from '@ant-design/icons-vue'
import { formatNumber } from '@/utils/format'

const router = useRouter()
const userStore = useUserStore()

// 轮播图数据
const banners = ref([
  {
    id: 1,
    title: '年度游戏主播评选',
    description: '为你喜欢的主播投票',
    imageUrl: 'https://picsum.photos/1200/300'
  },
  {
    id: 2,
    title: '电竞赛事直播',
    description: '英雄联盟全球总决赛',
    imageUrl: 'https://picsum.photos/1200/300'
  }
])

// 分类数据
const categories = ref([
  { id: 1, name: '游戏' },
  { id: 2, name: '娱乐' },
  { id: 3, name: '电竞' },
  { id: 4, name: '音乐' },
  { id: 5, name: '户外' },
  { id: 6, name: '美食' },
  { id: 7, name: '教育' },
  { id: 8, name: '科技' }
])

const activeCategory = ref('all')
const activeSubCategory = ref(null)

// 直播间列表
const liveRooms = ref([])
const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)

// 处理分类切换
const handleCategoryChange = (key) => {
  activeCategory.value = key
  activeSubCategory.value = null
  resetList()
}

// 处理子分类点击
const handleSubCategoryClick = (category) => {
  activeSubCategory.value = activeSubCategory.value === category.id ? null : category.id
  resetList()
}

// 重置列表
const resetList = () => {
  page.value = 1
  liveRooms.value = []
  fetchLiveRooms()
}

// 处理直播间点击
const handleRoomClick = (room) => {
  router.push(`/live/room/${room.id}`)
}

// 加载更多
const loadMore = () => {
  page.value++
  fetchLiveRooms()
}

// 获取直播间列表
const fetchLiveRooms = async () => {
  try {
    loading.value = true
    // TODO: 调用接口获取直播间列表
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    const newRooms = Array(12).fill(null).map((_, index) => ({
      id: liveRooms.value.length + index + 1,
      title: `示例直播间标题 ${liveRooms.value.length + index + 1}`,
      coverUrl: 'https://picsum.photos/300/200',
      viewers: Math.floor(Math.random() * 10000),
      category: categories.value[Math.floor(Math.random() * categories.value.length)].name,
      isHot: Math.random() > 0.8,
      streamer: {
        name: '示例主播',
        avatar: 'https://picsum.photos/32/32',
        isVip: Math.random() > 0.7
      }
    }))

    liveRooms.value.push(...newRooms)
    hasMore.value = page.value < 5 // 模拟只有5页数据
  } catch (error) {
    console.error('获取直播间列表失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchLiveRooms()
})
</script>

<style lang="less" scoped>
.live {
  padding: 24px;

  .banner {
    margin-bottom: 24px;

    .banner-item {
      position: relative;
      height: 300px;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .banner-content {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 24px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
        color: #fff;

        h2 {
          margin: 0 0 8px;
          font-size: 24px;
          color: #fff;
        }

        p {
          margin: 0;
          font-size: 16px;
          opacity: 0.8;
        }
      }
    }
  }

  .category-nav {
    margin-bottom: 24px;
    background: #fff;
    border-radius: 4px;
    padding: 0 16px;

    .sub-categories {
      padding: 16px 0;

      .ant-tag {
        padding: 4px 12px;
        cursor: pointer;
        transition: all 0.3s;
        margin-bottom: 8px;

        &:hover {
          color: #1890ff;
          border-color: #1890ff;
        }

        &.active {
          color: #fff;
          background: #1890ff;
          border-color: #1890ff;
        }
      }
    }

    .empty-tip {
      padding: 32px 0;
      text-align: center;
      color: rgba(0, 0, 0, 0.45);

      .anticon {
        font-size: 48px;
        margin-bottom: 16px;
      }

      p {
        margin-bottom: 16px;
      }
    }
  }

  .live-list {
    .live-card {
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-2px);
      }

      .room-cover {
        position: relative;
        padding-top: 56.25%;
        border-radius: 4px;
        overflow: hidden;

        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .live-tag {
          position: absolute;
          left: 8px;
          top: 8px;
          padding: 2px 8px;
          background: #ff4d4f;
          color: #fff;
          border-radius: 2px;
          font-size: 12px;

          .anticon {
            margin-right: 4px;
          }
        }

        .viewers {
          position: absolute;
          right: 8px;
          bottom: 8px;
          padding: 2px 6px;
          background: rgba(0, 0, 0, 0.75);
          color: #fff;
          border-radius: 2px;
          font-size: 12px;

          .anticon {
            margin-right: 4px;
          }
        }
      }

      .room-info {
        padding: 12px;
        background: #fff;
        border-radius: 0 0 4px 4px;

        .room-title {
          margin: 0 0 8px;
          font-size: 14px;
          line-height: 1.4;
          height: 40px;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .streamer-info {
          display: flex;
          align-items: center;
          margin-bottom: 8px;

          .streamer-name {
            margin: 0 8px;
            color: rgba(0, 0, 0, 0.85);
            font-size: 14px;
          }
        }

        .room-tags {
          .ant-tag {
            margin-bottom: 4px;
          }
        }
      }
    }
  }

  .load-more {
    text-align: center;
    margin-top: 24px;
  }
}
</style> 