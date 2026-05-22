<template>
  <div class="home">
    <!-- 轮播图区域 -->
    <div class="banner-section">
      <div class="banner-content">
        <!-- 主轮播图 -->
        <div class="main-banner">
          <a-carousel autoplay>
            <div v-for="banner in banners" :key="banner.id" class="banner-item">
              <img :src="banner.imageUrl" :alt="banner.title">
              <div class="banner-info">
                <h2>{{ banner.title }}</h2>
                <p>{{ banner.description }}</p>
              </div>
            </div>
          </a-carousel>
        </div>
        <!-- 右侧小轮播图 -->
        <div class="side-banners">
          <div v-for="item in sideBanners" :key="item.id" class="side-banner-item">
            <img :src="item.imageUrl" :alt="item.title">
            <div class="banner-info">
              <h3>{{ item.title }}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分区导航 -->
    <div class="channel-section">
      <div class="section-content">
        <div class="channel-list">
          <div v-for="channel in channels" :key="channel.id" 
               class="channel-item" @click="handleChannelClick(channel)">
            <div class="channel-icon">
              <component :is="channel.icon" />
            </div>
            <span>{{ channel.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 推荐视频区域 -->
    <div class="recommend-section">
      <div class="section-content">
        <!-- 分区标题 -->
        <div class="section-header">
          <div class="header-left">
            <h2>推荐视频</h2>
            <div class="header-tabs">
              <a-radio-group v-model:value="recommendType" button-style="solid">
                <a-radio-button value="all">全部</a-radio-button>
                <a-radio-button value="live">直播</a-radio-button>
                <a-radio-button value="video">视频</a-radio-button>
              </a-radio-group>
            </div>
          </div>
          <div class="header-right">
            <a-button type="link" @click="handleRefresh">
              <sync-outlined /> 换一换
            </a-button>
          </div>
        </div>

        <!-- 视频列表 -->
        <div class="video-list">
          <a-row :gutter="[20, 20]">
            <a-col :span="6" v-for="video in recommendVideos" :key="video.id">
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
                    <div class="uploader">
                      <a-avatar :size="24" :src="video.uploader.avatar" />
                      <span class="uploader-name">{{ video.uploader.name }}</span>
                    </div>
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
      </div>
    </div>

    <!-- 分区视频 -->
    <div v-for="section in videoSections" :key="section.id" class="video-section">
      <div class="section-content">
        <div class="section-header">
          <div class="header-left">
            <h2>
              <component :is="section.icon" /> {{ section.name }}
              <a-button type="link" size="small" @click="$router.push(`/channel/${section.id}`)">
                查看更多 <right-outlined />
              </a-button>
            </h2>
          </div>
          <div class="header-right">
            <a-radio-group v-model:value="section.rankType" button-style="solid" size="small">
              <a-radio-button value="hot">最热</a-radio-button>
              <a-radio-button value="new">最新</a-radio-button>
            </a-radio-group>
          </div>
        </div>

        <div class="video-list">
          <a-row :gutter="[20, 20]">
            <a-col :span="6" v-for="video in section.videos" :key="video.id">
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
                    <div class="uploader">
                      <a-avatar :size="24" :src="video.uploader.avatar" />
                      <span class="uploader-name">{{ video.uploader.name }}</span>
                    </div>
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
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  PlayCircleOutlined,
  UserOutlined,
  EyeOutlined,
  LikeOutlined,
  RightOutlined,
  SyncOutlined,
  VideoCameraOutlined,
  CustomerServiceOutlined,
  RocketOutlined,
  HeartOutlined,
  CoffeeOutlined,
  StarOutlined,
  TrophyOutlined
} from '@ant-design/icons-vue'
import { formatNumber, formatDuration } from '@/utils/format'

const router = useRouter()

// 轮播图数据
const banners = ref([
  {
    id: 1,
    title: '2024年最新Vue3教程',
    description: '从入门到精通的完整学习路线',
    imageUrl: 'https://picsum.photos/800/400'
  },
  {
    id: 2,
    title: '精彩游戏视频',
    description: '最新游戏实况和解说',
    imageUrl: 'https://picsum.photos/800/400'
  }
])

// 右侧小轮播图
const sideBanners = ref([
  {
    id: 1,
    title: '每周热门',
    imageUrl: 'https://picsum.photos/400/200'
  },
  {
    id: 2,
    title: '新人推荐',
    imageUrl: 'https://picsum.photos/400/200'
  }
])

// 频道数据
const channels = ref([
  { id: 1, name: '游戏', icon: VideoCameraOutlined },
  { id: 2, name: '音乐', icon: CustomerServiceOutlined },
  { id: 3, name: '动画', icon: VideoCameraOutlined },
  { id: 4, name: '科技', icon: RocketOutlined },
  { id: 5, name: '生活', icon: HeartOutlined },
  { id: 6, name: '美食', icon: CoffeeOutlined },
  { id: 7, name: '时尚', icon: StarOutlined },
  { id: 8, name: '运动', icon: TrophyOutlined }
])

// 推荐类型
const recommendType = ref('all')

// 推荐视频
const recommendVideos = ref([])

// 分区视频
const videoSections = ref([
  {
    id: 1,
    name: '游戏区',
    icon: VideoCameraOutlined,
    rankType: 'hot',
    videos: []
  },
  {
    id: 2,
    name: '音乐区',
    icon: CustomerServiceOutlined,
    rankType: 'hot',
    videos: []
  }
])

// 处理频道点击
const handleChannelClick = (channel) => {
  router.push(`/channel/${channel.id}`)
}

// 处理视频点击
const handleVideoClick = (video) => {
  router.push(`/video/${video.id}`)
}

// 刷新推荐
const handleRefresh = async () => {
  await fetchRecommendVideos()
}

// 获取推荐视频
const fetchRecommendVideos = async () => {
  // TODO: 调用获取推荐视频的 API
  recommendVideos.value = Array(8).fill(null).map((_, index) => ({
    id: index + 1,
    title: `推荐视频标题 ${index + 1}`,
    coverUrl: 'https://picsum.photos/300/200',
    duration: Math.floor(Math.random() * 3600),
    isVip: Math.random() > 0.8,
    uploader: {
      name: '示例用户',
      avatar: 'https://picsum.photos/32/32'
    },
    views: Math.floor(Math.random() * 100000),
    likes: Math.floor(Math.random() * 10000)
  }))
}

// 获取分区视频
const fetchSectionVideos = async () => {
  // TODO: 调用获取分区视频的 API
  videoSections.value.forEach(section => {
    section.videos = Array(8).fill(null).map((_, index) => ({
      id: index + 1,
      title: `${section.name}视频标题 ${index + 1}`,
      coverUrl: 'https://picsum.photos/300/200',
      duration: Math.floor(Math.random() * 3600),
      isVip: Math.random() > 0.8,
      uploader: {
        name: '示例用户',
        avatar: 'https://picsum.photos/32/32'
      },
      views: Math.floor(Math.random() * 100000),
      likes: Math.floor(Math.random() * 10000)
    }))
  })
}

onMounted(() => {
  fetchRecommendVideos()
  fetchSectionVideos()
})
</script>

<style lang="less" scoped>
.home {
  min-height: 100vh;
  background: #f1f2f3;

  .banner-section {
    background: #fff;
    padding: 20px 0;
    margin-bottom: 20px;

    .banner-content {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      gap: 20px;

      .main-banner {
        flex: 1;
        height: 400px;
        border-radius: 6px;
        overflow: hidden;

        .banner-item {
          position: relative;
          height: 400px;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .banner-info {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            padding: 20px;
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

      .side-banners {
        width: 320px;
        display: flex;
        flex-direction: column;
        gap: 20px;

        .side-banner-item {
          position: relative;
          height: 190px;
          border-radius: 6px;
          overflow: hidden;
          cursor: pointer;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s;
          }

          .banner-info {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            padding: 12px;
            background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
            color: #fff;

            h3 {
              margin: 0;
              font-size: 16px;
              color: #fff;
            }
          }

          &:hover img {
            transform: scale(1.05);
          }
        }
      }
    }
  }

  .channel-section {
    background: #fff;
    padding: 16px 0;
    margin-bottom: 20px;

    .section-content {
      max-width: 1280px;
      margin: 0 auto;

      .channel-list {
        display: flex;
        flex-wrap: wrap;
        gap: 40px;

        .channel-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: all 0.3s;

          .channel-icon {
            font-size: 28px;
            margin-bottom: 8px;
            color: #666;
          }

          span {
            font-size: 14px;
            color: #666;
          }

          &:hover {
            transform: translateY(-2px);
            
            .channel-icon {
              color: #00aeec;
            }

            span {
              color: #00aeec;
            }
          }
        }
      }
    }
  }

  .recommend-section,
  .video-section {
    margin-bottom: 20px;

    .section-content {
      max-width: 1280px;
      margin: 0 auto;
      background: #fff;
      border-radius: 6px;
      padding: 20px;

      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;

        .header-left {
          display: flex;
          align-items: center;
          gap: 20px;

          h2 {
            margin: 0;
            font-size: 20px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;

            .anticon {
              color: #00aeec;
            }
          }
        }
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

            .video-title {
              color: #00aeec;
            }
          }

          .video-cover {
            position: relative;
            padding-top: 56.25%;
            border-radius: 6px;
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
            padding: 12px 0;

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
              transition: color 0.3s;
            }

            .video-meta {
              .uploader {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 8px;

                .uploader-name {
                  font-size: 13px;
                  color: #666;
                }
              }

              .stats {
                font-size: 12px;
                color: #999;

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
    }
  }
}
</style> 