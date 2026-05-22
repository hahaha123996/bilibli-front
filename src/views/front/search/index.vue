<template>
  <div class="search">
    <!-- 搜索结果统计 -->
    <div class="search-header">
      <h2>
        搜索 "{{ keyword }}" 
        <span class="result-count">找到 {{ total }} 个结果</span>
      </h2>
      <div class="search-filters">
        <a-radio-group v-model:value="filter.type" button-style="solid">
          <a-radio-button value="all">全部</a-radio-button>
          <a-radio-button value="video">视频</a-radio-button>
          <a-radio-button value="live">直播</a-radio-button>
          <a-radio-button value="user">用户</a-radio-button>
        </a-radio-group>
      </div>
    </div>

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
          <a-select-option value="all">全部时间</a-select-option>
          <a-select-option value="day">24小时内</a-select-option>
          <a-select-option value="week">一周内</a-select-option>
          <a-select-option value="month">一月内</a-select-option>
          <a-select-option value="year">一年内</a-select-option>
        </a-select>

        <a-select
          v-model:value="filter.order"
          style="width: 120px"
          @change="handleFilterChange"
        >
          <a-select-option value="relevance">相关度</a-select-option>
          <a-select-option value="latest">最新发布</a-select-option>
          <a-select-option value="views">播放最多</a-select-option>
        </a-select>
      </a-space>
    </div>

    <!-- 搜索结果列表 -->
    <div class="search-results">
      <!-- 视频结果 -->
      <template v-if="filter.type === 'all' || filter.type === 'video'">
        <div class="result-section" v-if="videos.length > 0">
          <h3 v-if="filter.type === 'all'">视频</h3>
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
                    </div>
                  </div>
                </div>
              </div>
            </a-col>
          </a-row>
        </div>
      </template>

      <!-- 直播结果 -->
      <template v-if="filter.type === 'all' || filter.type === 'live'">
        <div class="result-section" v-if="liveRooms.length > 0">
          <h3 v-if="filter.type === 'all'">直播</h3>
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
                  </div>
                </div>
              </div>
            </a-col>
          </a-row>
        </div>
      </template>

      <!-- 用户结果 -->
      <template v-if="filter.type === 'all' || filter.type === 'user'">
        <div class="result-section" v-if="users.length > 0">
          <h3 v-if="filter.type === 'all'">用户</h3>
          <a-list :data-source="users">
            <template #renderItem="{ item: user }">
              <a-list-item>
                <a-list-item-meta>
                  <template #avatar>
                    <a-avatar :size="48" :src="user.avatar" />
                  </template>
                  <template #title>
                    <div class="user-title">
                      <span class="username">{{ user.username }}</span>
                      <a-tag v-if="user.isVip" color="gold">VIP</a-tag>
                    </div>
                  </template>
                  <template #description>
                    <div class="user-stats">
                      <span>视频: {{ user.videoCount }}</span>
                      <span>粉丝: {{ formatNumber(user.followers) }}</span>
                      <span>获赞: {{ formatNumber(user.likes) }}</span>
                    </div>
                  </template>
                </a-list-item-meta>
                <template #extra>
                  <a-button 
                    :type="user.isFollowed ? 'default' : 'primary'"
                    @click.stop="handleFollow(user)"
                  >
                    {{ user.isFollowed ? '已关注' : '关注' }}
                  </a-button>
                </template>
              </a-list-item>
            </template>
          </a-list>
        </div>
      </template>

      <!-- 加载更多 -->
      <div class="load-more" v-if="hasMore">
        <a-button :loading="loading" @click="loadMore">加载更多</a-button>
      </div>

      <!-- 无结果提示 -->
      <div class="empty-result" v-if="!loading && total === 0">
        <empty-outlined />
        <p>暂无搜索结果</p>
        <p class="tips">
          建议：
          <ul>
            <li>请检查输入是否正确</li>
            <li>尝试其他的筛选条件</li>
            <li>使用更简单的关键词</li>
          </ul>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import {
  PlayCircleOutlined,
  VideoCameraOutlined,
  UserOutlined,
  EyeOutlined,
  LikeOutlined,
  InboxOutlined as EmptyOutlined
} from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'
import { formatNumber, formatDuration } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

// 搜索关键词
const keyword = ref('')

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
  type: 'all',
  category: undefined,
  timeRange: 'all',
  order: 'relevance'
})

// 搜索结果
const videos = ref([])
const liveRooms = ref([])
const users = ref([])
const total = ref(0)
const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)

// 监听路由参数变化
watch(
  () => route.query,
  (query) => {
    if (query.keyword) {
      keyword.value = query.keyword
      resetSearch()
    }
  },
  { immediate: true }
)

// 处理筛选条件变化
const handleFilterChange = () => {
  resetSearch()
}

// 重置搜索
const resetSearch = () => {
  page.value = 1
  videos.value = []
  liveRooms.value = []
  users.value = []
  total.value = 0
  fetchSearchResults()
}

// 处理视频点击
const handleVideoClick = (video) => {
  router.push(`/video/${video.id}`)
}

// 处理直播间点击
const handleRoomClick = (room) => {
  router.push(`/live/room/${room.id}`)
}

// 处理关注用户
const handleFollow = async (user) => {
  if (!userStore.token) {
    message.warning('请先登录')
    return
  }
  try {
    // TODO: 调用关注 API
    user.isFollowed = !user.isFollowed
    user.followers += user.isFollowed ? 1 : -1
    message.success(user.isFollowed ? '关注成功' : '已取消关注')
  } catch (error) {
    message.error('操作失败')
  }
}

// 加载更多
const loadMore = () => {
  page.value++
  fetchSearchResults()
}

// 获取搜索结果
const fetchSearchResults = async () => {
  if (!keyword.value) return
  
  try {
    loading.value = true
    // TODO: 调用搜索 API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    if (filter.type === 'all' || filter.type === 'video') {
      const newVideos = Array(8).fill(null).map((_, index) => ({
        id: videos.value.length + index + 1,
        title: `视频标题 ${videos.value.length + index + 1}`,
        coverUrl: 'https://picsum.photos/300/200',
        duration: Math.floor(Math.random() * 3600),
        isVip: Math.random() > 0.8,
        uploader: '示例用户',
        views: Math.floor(Math.random() * 100000),
        likes: Math.floor(Math.random() * 10000)
      }))
      videos.value.push(...newVideos)
    }

    if (filter.type === 'all' || filter.type === 'live') {
      const newRooms = Array(4).fill(null).map((_, index) => ({
        id: liveRooms.value.length + index + 1,
        title: `直播间标题 ${liveRooms.value.length + index + 1}`,
        coverUrl: 'https://picsum.photos/300/200',
        viewers: Math.floor(Math.random() * 10000),
        streamer: {
          name: '示例主播',
          avatar: 'https://picsum.photos/32/32'
        }
      }))
      liveRooms.value.push(...newRooms)
    }

    if (filter.type === 'all' || filter.type === 'user') {
      const newUsers = Array(4).fill(null).map((_, index) => ({
        id: users.value.length + index + 1,
        username: `用户${users.value.length + index + 1}`,
        avatar: 'https://picsum.photos/48/48',
        isVip: Math.random() > 0.8,
        videoCount: Math.floor(Math.random() * 100),
        followers: Math.floor(Math.random() * 10000),
        likes: Math.floor(Math.random() * 100000),
        isFollowed: Math.random() > 0.5
      }))
      users.value.push(...newUsers)
    }

    total.value = videos.value.length + liveRooms.value.length + users.value.length
    hasMore.value = page.value < 5 // 模拟只有5页数据
  } catch (error) {
    console.error('搜索失败:', error)
    message.error('搜索失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (keyword.value) {
    fetchSearchResults()
  }
})
</script>

<style lang="less" scoped>
.search {
  padding: 24px;

  .search-header {
    margin-bottom: 24px;

    h2 {
      margin: 0 0 16px;
      font-size: 24px;
      font-weight: 500;

      .result-count {
        font-size: 16px;
        color: rgba(0, 0, 0, 0.45);
        margin-left: 12px;
      }
    }
  }

  .filter-bar {
    margin-bottom: 24px;
    padding: 16px;
    background: #fff;
    border-radius: 4px;
  }

  .search-results {
    .result-section {
      margin-bottom: 32px;

      h3 {
        margin: 0 0 16px;
        font-size: 18px;
        font-weight: 500;
      }
    }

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

          .streamer-name {
            margin-left: 8px;
            color: rgba(0, 0, 0, 0.85);
            font-size: 14px;
          }
        }
      }
    }

    .user-title {
      display: flex;
      align-items: center;
      gap: 8px;

      .username {
        font-size: 16px;
        font-weight: 500;
      }
    }

    .user-stats {
      span {
        margin-right: 16px;
      }
    }
  }

  .load-more {
    text-align: center;
    margin-top: 24px;
  }

  .empty-result {
    text-align: center;
    padding: 48px 0;
    color: rgba(0, 0, 0, 0.45);

    .anticon {
      font-size: 48px;
      margin-bottom: 16px;
    }

    p {
      margin: 8px 0;
    }

    .tips {
      text-align: left;
      max-width: 300px;
      margin: 16px auto;

      ul {
        margin: 8px 0 0 20px;
        padding: 0;
      }
    }
  }
}
</style> 
