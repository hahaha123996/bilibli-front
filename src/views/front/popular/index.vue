<template>
  <div class="popular">
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <a-space>
        <a-select
          v-model:value="filter.category"
          style="width: 120px"
          placeholder="全部分类"
          allowClear
          @change="handleFilterChange"
        >
          <a-select-option 
            v-for="category in categories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.name }}
          </a-select-option>
        </a-select>

        <a-select
          v-model:value="filter.timeRange"
          style="width: 120px"
          @change="handleFilterChange"
        >
          <a-select-option value="day">24小时</a-select-option>
          <a-select-option value="week">本周</a-select-option>
          <a-select-option value="month">本月</a-select-option>
        </a-select>

        <a-select
          v-model:value="filter.order"
          style="width: 120px"
          @change="handleFilterChange"
        >
          <a-select-option value="views">播放最多</a-select-option>
          <a-select-option value="likes">点赞最多</a-select-option>
          <a-select-option value="comments">评论最多</a-select-option>
        </a-select>
      </a-space>
    </div>

    <!-- 视频列表 -->
    <div class="video-list">
      <a-row :gutter="[16, 16]">
        <a-col :span="6" v-for="video in videos" :key="video.id">
          <div class="video-card" @click="handleVideoClick(video)">
            <div class="video-cover">
              <img :src="video.coverUrl" :alt="video.title">
              <div class="video-duration">{{ formatDuration(video.duration) }}</div>
              <div class="video-play">
                <play-circle-outlined />
              </div>
              <a-tag v-if="video.isVip" class="vip-tag" color="gold">VIP</a-tag>
            </div>
            <div class="video-info">
              <h3 class="video-title" :title="video.title">{{ video.title }}</h3>
              <div class="video-meta">
                <span class="uploader">
                  <user-outlined /> {{ video.uploader }}
                </span>
                <div class="stats">
                  <span><eye-outlined /> {{ formatNumber(video.views) }}</span>
                  <span><like-outlined /> {{ formatNumber(video.likes) }}</span>
                  <span><message-outlined /> {{ formatNumber(video.comments) }}</span>
                </div>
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
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  PlayCircleOutlined,
  UserOutlined,
  EyeOutlined,
  LikeOutlined,
  MessageOutlined
} from '@ant-design/icons-vue'
import { formatNumber, formatDuration } from '@/utils/format'

const router = useRouter()

// 分类数据
const categories = ref([
  { id: 1, name: '游戏' },
  { id: 2, name: '音乐' },
  { id: 3, name: '动画' },
  { id: 4, name: '科技' },
  { id: 5, name: '生活' },
  { id: 6, name: '美食' },
  { id: 7, name: '时尚' },
  { id: 8, name: '运动' }
])

// 筛选条件
const filter = reactive({
  category: undefined,
  timeRange: 'week',
  order: 'views'
})

// 视频列表
const videos = ref([
  {
    id: 1,
    title: '2024年最新Vue3教程',
    coverUrl: 'https://picsum.photos/300/200',
    duration: 1800,
    isVip: true,
    uploader: '张三',
    views: 12890,
    likes: 2341,
    comments: 521
  },
  // ... 更多视频数据
])

const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)

// 处理筛选条件变化
const handleFilterChange = () => {
  page.value = 1
  videos.value = []
  fetchVideos()
}

// 处理视频点击
const handleVideoClick = (video) => {
  router.push(`/video/${video.id}`)
}

// 加载更多
const loadMore = () => {
  page.value++
  fetchVideos()
}

// 获取视频列表
const fetchVideos = async () => {
  try {
    loading.value = true
    // TODO: 调用接口获取视频列表
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    const newVideos = Array(12).fill(null).map((_, index) => ({
      id: videos.value.length + index + 1,
      title: `示例视频标题 ${videos.value.length + index + 1}`,
      coverUrl: 'https://picsum.photos/300/200',
      duration: Math.floor(Math.random() * 3600),
      isVip: Math.random() > 0.8,
      uploader: '示例用户',
      views: Math.floor(Math.random() * 100000),
      likes: Math.floor(Math.random() * 10000),
      comments: Math.floor(Math.random() * 1000)
    }))

    videos.value.push(...newVideos)
    hasMore.value = page.value < 5 // 模拟只有5页数据
  } catch (error) {
    console.error('获取视频列表失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchVideos()
})
</script>

<style lang="less" scoped>
.popular {
  padding: 24px;

  .filter-bar {
    margin-bottom: 24px;
    padding: 16px;
    background: #fff;
    border-radius: 4px;
  }

  .video-list {
    .video-card {
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-2px);

        .video-play {
          opacity: 1;
        }
      }

      .video-cover {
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

        .video-duration {
          position: absolute;
          right: 8px;
          bottom: 8px;
          padding: 2px 6px;
          background: rgba(0, 0, 0, 0.75);
          color: #fff;
          border-radius: 2px;
          font-size: 12px;
        }

        .video-play {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 48px;
          color: #fff;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .vip-tag {
          position: absolute;
          top: 8px;
          right: 8px;
          font-size: 12px;
          padding: 0 6px;
          border-radius: 2px;
        }
      }

      .video-info {
        padding: 12px;
        background: #fff;
        border-radius: 0 0 4px 4px;

        .video-title {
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

        .video-meta {
          font-size: 12px;
          color: rgba(0, 0, 0, 0.45);

          .uploader {
            margin-bottom: 4px;
            display: block;
          }

          .stats {
            span {
              margin-right: 12px;

              .anticon {
                margin-right: 4px;
              }
            }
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