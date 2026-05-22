<template>
  <div class="profile">
    <!-- 用户信息卡片 -->
    <div class="user-card">
      <div class="user-header">
        <div class="user-avatar">
          <a-avatar :size="100" :src="userInfo.avatar" />
          <div class="avatar-edit" @click="handleAvatarClick">
            <camera-outlined />
          </div>
        </div>
        <div class="user-info">
          <h2 class="username">
            {{ userInfo.username }}
            <a-tag v-if="userInfo.isVip" color="gold">VIP</a-tag>
          </h2>
          <div class="user-meta">
            <span>UID: {{ userInfo.id }}</span>
            <span>注册时间: {{ formatDate(userInfo.createTime) }}</span>
          </div>
          <div class="user-stats">
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.videoCount }}</div>
              <div class="stat-label">视频</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ formatNumber(userInfo.followers) }}</div>
              <div class="stat-label">粉丝</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ formatNumber(userInfo.following) }}</div>
              <div class="stat-label">关注</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ formatNumber(userInfo.likes) }}</div>
              <div class="stat-label">获赞</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content-area">
      <a-tabs v-model:activeKey="activeTab">
        <!-- 我的视频 -->
        <a-tab-pane key="videos" tab="我的视频">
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
                      <div class="stats">
                        <span><eye-outlined /> {{ formatNumber(video.views) }}</span>
                        <span><like-outlined /> {{ formatNumber(video.likes) }}</span>
                      </div>
                      <div class="video-time">{{ formatDate(video.uploadTime) }}</div>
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
        </a-tab-pane>

        <!-- 我的收藏 -->
        <a-tab-pane key="favorites" tab="我的收藏">
          <div class="video-list">
            <a-row :gutter="[16, 16]">
              <a-col :span="6" v-for="video in favorites" :key="video.id">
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
                        <user-outlined /> {{ video.uploader }}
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
            <!-- 加载更多 -->
            <div class="load-more" v-if="hasMore">
              <a-button :loading="loading" @click="loadMore">加载更多</a-button>
            </div>
          </div>
        </a-tab-pane>

        <!-- 关注列表 -->
        <a-tab-pane key="following" tab="关注列表">
          <a-list :data-source="followingList">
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
                  <a-button type="primary" @click="handleUnfollow(user)">
                    取消关注
                  </a-button>
                </template>
              </a-list-item>
            </template>
          </a-list>
          <!-- 加载更多 -->
          <div class="load-more" v-if="hasMore">
            <a-button :loading="loading" @click="loadMore">加载更多</a-button>
          </div>
        </a-tab-pane>
      </a-tabs>
    </div>

    <!-- 头像上传模态框 -->
    <a-modal
      v-model:visible="uploadVisible"
      title="更换头像"
      :footer="null"
      @cancel="handleUploadCancel"
    >
      <a-upload
        name="avatar"
        list-type="picture-card"
        class="avatar-uploader"
        :show-upload-list="false"
        :before-upload="beforeUpload"
        :customRequest="handleAvatarUpload"
      >
        <img v-if="previewUrl" :src="previewUrl" alt="avatar" />
        <div v-else>
          <plus-outlined />
          <div style="margin-top: 8px">上传</div>
        </div>
      </a-upload>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { message } from 'ant-design-vue'
import {
  CameraOutlined,
  PlayCircleOutlined,
  UserOutlined,
  EyeOutlined,
  LikeOutlined,
  PlusOutlined
} from '@ant-design/icons-vue'
import { formatNumber, formatDate, formatDuration } from '@/utils/format'

const router = useRouter()
const userStore = useUserStore()

// 用户信息
const userInfo = ref({
  id: 1,
  username: '示例用户',
  avatar: 'https://picsum.photos/100/100',
  isVip: true,
  createTime: '2024-01-01 12:00:00',
  videoCount: 12,
  followers: 1234,
  following: 45,
  likes: 5678
})

// 标签页
const activeTab = ref('videos')

// 视频列表
const videos = ref([])
const favorites = ref([])
const followingList = ref([])
const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)

// 头像上传相关
const uploadVisible = ref(false)
const previewUrl = ref('')

// 处理头像点击
const handleAvatarClick = () => {
  uploadVisible.value = true
}

// 上传前检查
const beforeUpload = (file) => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
  if (!isJpgOrPng) {
    message.error('只能上传 JPG/PNG 格式的图片！')
    return false
  }
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isLt2M) {
    message.error('图片必须小于 2MB！')
    return false
  }
  return true
}

// 处理头像上传
const handleAvatarUpload = async ({ file }) => {
  try {
    // TODO: 调用上传接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    const url = URL.createObjectURL(file)
    userInfo.value.avatar = url
    message.success('头像更新成功')
    uploadVisible.value = false
  } catch (error) {
    message.error('上传失败')
  }
}

// 处理上传取消
const handleUploadCancel = () => {
  uploadVisible.value = false
  previewUrl.value = ''
}

// 处理视频点击
const handleVideoClick = (video) => {
  router.push(`/video/${video.id}`)
}

// 取消关注
const handleUnfollow = async (user) => {
  try {
    // TODO: 调用取消关注接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    followingList.value = followingList.value.filter(u => u.id !== user.id)
    message.success('已取消关注')
  } catch (error) {
    message.error('操作失败')
  }
}

// 加载更多
const loadMore = () => {
  page.value++
  fetchData()
}

// 获取数据
const fetchData = async () => {
  try {
    loading.value = true
    // TODO: 调用相应的接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    const newItems = Array(8).fill(null).map((_, index) => ({
      id: Math.random(),
      title: `示例视频标题 ${index + 1}`,
      coverUrl: 'https://picsum.photos/300/200',
      duration: Math.floor(Math.random() * 3600),
      isVip: Math.random() > 0.8,
      uploader: '示例用户',
      views: Math.floor(Math.random() * 100000),
      likes: Math.floor(Math.random() * 10000),
      uploadTime: '2024-01-17 14:23:00'
    }))

    if (activeTab.value === 'videos') {
      videos.value.push(...newItems)
    } else if (activeTab.value === 'favorites') {
      favorites.value.push(...newItems)
    } else if (activeTab.value === 'following') {
      const newUsers = Array(8).fill(null).map((_, index) => ({
        id: Math.random(),
        username: `用户${index + 1}`,
        avatar: 'https://picsum.photos/48/48',
        isVip: Math.random() > 0.8,
        videoCount: Math.floor(Math.random() * 100),
        followers: Math.floor(Math.random() * 10000),
        likes: Math.floor(Math.random() * 100000)
      }))
      followingList.value.push(...newUsers)
    }

    hasMore.value = page.value < 5 // 模拟只有5页数据
  } catch (error) {
    console.error('获取数据失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style lang="less" scoped>
.profile {
  padding: 24px;

  .user-card {
    background: #fff;
    border-radius: 4px;
    padding: 24px;
    margin-bottom: 24px;

    .user-header {
      display: flex;
      gap: 24px;

      .user-avatar {
        position: relative;
        width: 100px;
        height: 100px;

        .avatar-edit {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 32px;
          background: rgba(0, 0, 0, 0.6);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.3s;
        }

        &:hover .avatar-edit {
          opacity: 1;
        }
      }

      .user-info {
        flex: 1;

        .username {
          margin: 0 0 8px;
          font-size: 24px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .user-meta {
          color: rgba(0, 0, 0, 0.45);
          margin-bottom: 16px;

          span {
            margin-right: 16px;
          }
        }

        .user-stats {
          display: flex;
          gap: 48px;

          .stat-item {
            text-align: center;

            .stat-value {
              font-size: 20px;
              font-weight: 500;
              color: rgba(0, 0, 0, 0.85);
            }

            .stat-label {
              color: rgba(0, 0, 0, 0.45);
            }
          }
        }
      }
    }
  }

  .content-area {
    background: #fff;
    border-radius: 4px;
    padding: 24px;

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
            }

            .stats {
              span {
                margin-right: 12px;

                .anticon {
                  margin-right: 4px;
                }
              }
            }

            .video-time {
              margin-top: 4px;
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

  .avatar-uploader {
    :deep(.ant-upload) {
      width: 200px;
      height: 200px;
    }
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}
</style> 