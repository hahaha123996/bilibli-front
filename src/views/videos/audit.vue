<template>
  <div class="video-audit">
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <a-space>
        <a-select
          v-model:value="searchParams.status"
          style="width: 120px"
          placeholder="审核状态"
          allowClear
          @change="onSearch"
        >
          <a-select-option value="pending">待审核</a-select-option>
          <a-select-option value="approved">已通过</a-select-option>
          <a-select-option value="rejected">已拒绝</a-select-option>
        </a-select>
        
        <a-select
          v-model:value="searchParams.categoryId"
          style="width: 120px"
          placeholder="视频分类"
          allowClear
          @change="onSearch"
        >
          <a-select-option 
            v-for="category in categories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.name }}
          </a-select-option>
        </a-select>
        
        <a-range-picker
          v-model:value="dateRange"
          @change="onDateChange"
        />
        
        <a-input-search
          v-model:value="searchParams.keyword"
          placeholder="搜索视频标题"
          style="width: 250px"
          @search="onSearch"
        />
      </a-space>
    </div>

    <!-- 视频列表 -->
    <div class="video-list">
      <a-row :gutter="[16, 16]">
        <a-col :span="8" v-for="video in videoList" :key="video.id">
          <a-card :bordered="false" class="video-card" :class="{ unaudited: video.status === 'pending' }">
            <!-- 视频封面 -->
            <div class="video-cover" @click="handlePreview(video)">
              <img :src="video.coverUrl" :alt="video.title">
              <div class="video-duration">03:24</div>
              <div class="video-play-icon">
                <play-circle-outlined />
              </div>
            </div>
            
            <!-- 视频信息 -->
            <div class="video-info">
              <h3 class="video-title" :title="video.title">{{ video.title }}</h3>
              <p class="video-desc">{{ video.description }}</p>
              <div class="video-meta">
                <span><user-outlined /> {{ video.uploader }}</span>
                <span><clock-circle-outlined /> {{ video.uploadTime }}</span>
              </div>
            </div>
            
            <!-- 审核状态和操作 -->
            <div class="video-footer">
              <a-tag :color="getStatusColor(video.status)">
                {{ getStatusText(video.status) }}
              </a-tag>
              <div class="video-actions">
                <a-space>
                  <a-button 
                    type="primary" 
                    size="small"
                    :disabled="video.status !== 'pending'"
                    @click="handleApprove(video)"
                  >
                    通过
                  </a-button>
                  <a-button 
                    danger 
                    size="small"
                    :disabled="video.status !== 'pending'"
                    @click="showRejectModal(video)"
                  >
                    拒绝
                  </a-button>
                </a-space>
              </div>
            </div>
          </a-card>
        </a-col>
      </a-row>
      
      <!-- 分页 -->
      <div class="pagination">
        <a-pagination
          v-model:current="pagination.current"
          :total="pagination.total"
          :pageSize="pagination.pageSize"
          show-quick-jumper
          show-size-changer
          @change="handlePageChange"
          @showSizeChange="handleSizeChange"
        />
      </div>
    </div>

    <!-- 视频预览模态框 -->
    <a-modal
      v-model:visible="previewVisible"
      :footer="null"
      width="1200px"
      :destroyOnClose="true"
      class="video-preview-modal"
      :centered="true"
      @cancel="handleModalClose"
      @afterClose="handleAfterClose"
    >
      <div class="video-preview" v-if="previewVideo">
        <!-- 视频播放器 -->
        <div class="video-player">
          <div class="player-wrapper">
            <video-player
              v-if="previewVisible"
              :key="`player-${previewVideo.id}`"
              :src="previewVideo.videoUrl"
              :poster="previewVideo.coverUrl"
              :title="previewVideo.title"
            />
          </div>
        </div>

        <!-- 视频信息 -->
        <div class="video-info">
          <h2 class="title">{{ previewVideo.title }}</h2>
          
          <div class="meta">
            <div class="meta-item">
              <eye-outlined />
              <span>{{ previewVideo.views }} 播放</span>
            </div>
            <div class="meta-item">
              <like-outlined />
              <span>{{ previewVideo.likes }} 点赞</span>
            </div>
            <div class="meta-item">
              <message-outlined />
              <span>{{ previewVideo.comments }} 评论</span>
            </div>
            <div class="meta-item">
              <clock-circle-outlined />
              <span>{{ previewVideo.uploadTime }}</span>
            </div>
          </div>

          <div class="uploader">
            <user-outlined />
            <span>{{ previewVideo.uploader }}</span>
          </div>

          <a-divider />

          <div class="info-item">
            <span class="label">视频分类：</span>
            <span class="value">{{ previewVideo.category }}</span>
          </div>

          <div class="info-item">
            <span class="label">审核状态：</span>
            <a-tag :color="getStatusColor(previewVideo.status)">
              {{ getStatusText(previewVideo.status) }}
            </a-tag>
          </div>

          <div class="info-item">
            <span class="label">视频描述：</span>
            <div class="description">{{ previewVideo.description }}</div>
          </div>

          <!-- 审核操作按钮 -->
          <div class="actions" v-if="previewVideo.status === 'pending'">
            <a-space>
              <a-button type="primary" size="large" @click="handleApprove(previewVideo)">
                通过审核
              </a-button>
              <a-button danger size="large" @click="showRejectModal(previewVideo)">
                拒绝通过
              </a-button>
            </a-space>
          </div>

          <!-- 导航按钮 -->
          <div class="video-nav">
            <a-space>
              <a-button 
                @click="handlePrevVideo"
                :disabled="!hasPrevVideo"
              >
                <template #icon><left-outlined /></template>
                上一个
              </a-button>
              <a-button 
                @click="handleNextVideo"
                :disabled="!hasNextVideo"
              >
                下一个
                <template #icon><right-outlined /></template>
              </a-button>
            </a-space>
          </div>
        </div>
      </div>
    </a-modal>

    <!-- 拒绝原因模态框 -->
    <a-modal
      v-model:visible="rejectVisible"
      title="拒绝原因"
      @ok="handleReject"
      :confirmLoading="rejectLoading"
    >
      <a-form :model="rejectForm">
        <a-form-item label="拒绝原因" required>
          <a-select
            v-model:value="rejectForm.reason"
            style="width: 100%"
            placeholder="请选择拒绝原因"
          >
            <a-select-option value="inappropriate">内容不当</a-select-option>
            <a-select-option value="copyright">版权问题</a-select-option>
            <a-select-option value="quality">质量不达标</a-select-option>
            <a-select-option value="other">其他原因</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="备注说明">
          <a-textarea
            v-model:value="rejectForm.comment"
            :rows="4"
            placeholder="请输入详细说明"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, nextTick } from 'vue'
import { message } from 'ant-design-vue'
import { 
  getVideoList,
  getCategories,
  auditVideo 
} from '@/api/video'
import {
  PlayCircleOutlined,
  UserOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  LikeOutlined,
  MessageOutlined,
  LeftOutlined,
  RightOutlined
} from '@ant-design/icons-vue'
import VideoPlayer from '@/components/VideoPlayer.vue'

// 状态定义
const videoList = ref([])
const categories = ref([])
const loading = ref(false)
const dateRange = ref([])
const searchParams = reactive({
  status: 'pending',
  categoryId: undefined,
  keyword: '',
  startDate: '',
  endDate: ''
})
const pagination = reactive({
  current: 1,
  pageSize: 12,
  total: 0
})

// 预览相关
const previewVisible = ref(false)
const previewVideo = ref(null)

// 拒绝相关
const rejectVisible = ref(false)
const rejectLoading = ref(false)
const currentVideo = ref(null)
const rejectForm = reactive({
  reason: '',
  comment: ''
})

// 添加导航相关的计算属性和方法
const currentVideoIndex = computed(() => {
  if (!previewVideo.value) return -1
  return videoList.value.findIndex(v => v.id === previewVideo.value.id)
})

const hasPrevVideo = computed(() => {
  return currentVideoIndex.value > 0
})

const hasNextVideo = computed(() => {
  return currentVideoIndex.value < videoList.value.length - 1
})

const handlePrevVideo = () => {
  if (hasPrevVideo.value) {
    const prevVideo = videoList.value[currentVideoIndex.value - 1]
    handleModalClose()
    setTimeout(() => {
      previewVideo.value = prevVideo
      previewVisible.value = true
    }, 300)
  }
}

const handleNextVideo = () => {
  if (hasNextVideo.value) {
    const nextVideo = videoList.value[currentVideoIndex.value + 1]
    handleModalClose()
    setTimeout(() => {
      previewVideo.value = nextVideo
      previewVisible.value = true
    }, 300)
  } else {
    handleModalClose()
  }
}

// 获取视频列表
const fetchVideoList = async () => {
  try {
    loading.value = true
    const { current, pageSize } = pagination
    const res = await getVideoList({ 
      page: current, 
      pageSize,
      ...searchParams
    })
    videoList.value = res.data.list
    pagination.total = res.data.total
  } catch (error) {
    message.error('获取视频列表失败')
  } finally {
    loading.value = false
  }
}

// 获取分类列表
const fetchCategories = async () => {
  try {
    const res = await getCategories()
    categories.value = res.data
  } catch (error) {
    message.error('获取分类列表失败')
  }
}

// 状态处理函数
const getStatusColor = (status) => {
  const map = {
    approved: 'success',
    pending: 'warning',
    rejected: 'error'
  }
  return map[status]
}

const getStatusText = (status) => {
  const map = {
    approved: '已通过',
    pending: '待审核',
    rejected: '已拒绝'
  }
  return map[status]
}

// 搜索和筛选
const onSearch = () => {
  pagination.current = 1
  fetchVideoList()
}

const onDateChange = (dates) => {
  if (dates) {
    searchParams.startDate = dates[0].format('YYYY-MM-DD')
    searchParams.endDate = dates[1].format('YYYY-MM-DD')
  } else {
    searchParams.startDate = ''
    searchParams.endDate = ''
  }
  onSearch()
}

// 分页处理
const handlePageChange = (page, pageSize) => {
  pagination.current = page
  pagination.pageSize = pageSize
  fetchVideoList()
}

const handleSizeChange = (current, size) => {
  pagination.pageSize = size
  fetchVideoList()
}

// 预览处理
const handlePreview = (video) => {
  previewVideo.value = video
  previewVisible.value = true
}

// 审核处理
const handleApprove = async (video) => {
  try {
    await auditVideo(video.id, 'approved')
    message.success('审核通过')
    await fetchVideoList()
    if (previewVisible.value) {
      previewVisible.value = false
    }
  } catch (error) {
    message.error('操作失败')
  }
}

const showRejectModal = (video) => {
  currentVideo.value = video
  rejectForm.reason = ''
  rejectForm.comment = ''
  rejectVisible.value = true
}

const handleReject = async () => {
  if (!rejectForm.reason) {
    message.warning('请选择拒绝原因')
    return
  }
  
  try {
    rejectLoading.value = true
    await auditVideo(currentVideo.value.id, 'rejected', rejectForm)
    message.success('已拒绝')
    rejectVisible.value = false
    await fetchVideoList()
    if (previewVisible.value) {
      previewVisible.value = false
    }
  } catch (error) {
    message.error('操作失败')
  } finally {
    rejectLoading.value = false
  }
}

// 添加视频错误处理函数
const handleVideoError = () => {
  message.error('视频加载失败')
}

// 修改模态框关闭处理函数
const handleModalClose = () => {
  previewVisible.value = false
}

const handleAfterClose = () => {
  previewVideo.value = null
}

// 初始化
onMounted(() => {
  fetchVideoList()
  fetchCategories()
})
</script>

<style lang="less" scoped>
.video-audit {
  padding: 24px;
  
  .filter-bar {
    margin-bottom: 24px;
  }
  
  .video-card {
    height: 100%;
    transition: all 0.3s;
    
    &.unaudited {
      border: 1px solid #faad14;
    }
    
    &:hover {
      box-shadow: 0 2px 8px rgba(0,0,0,0.09);
    }
    
    .video-cover {
      position: relative;
      padding-top: 56.25%;
      cursor: pointer;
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
        background: rgba(0,0,0,0.65);
        color: white;
        border-radius: 2px;
        font-size: 12px;
      }
      
      .video-play-icon {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 48px;
        color: white;
        opacity: 0;
        transition: all 0.3s;
      }
      
      &:hover {
        .video-play-icon {
          opacity: 1;
        }
      }
    }
    
    .video-info {
      margin: 16px 0;
      
      .video-title {
        margin: 0 0 8px;
        font-size: 16px;
        font-weight: 500;
        line-height: 1.4;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      
      .video-desc {
        margin: 0 0 8px;
        color: rgba(0,0,0,0.45);
        font-size: 12px;
        line-height: 1.6;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      
      .video-meta {
        color: rgba(0,0,0,0.45);
        font-size: 12px;
        
        span {
          margin-right: 16px;
          
          .anticon {
            margin-right: 4px;
          }
        }
      }
    }
    
    .video-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16px;
      border-top: 1px solid #f0f0f0;
    }
  }
  
  .pagination {
    margin-top: 24px;
    text-align: right;
  }
}

.video-preview-modal {
  :deep(.ant-modal-body) {
    padding: 0;
  }

  :deep(.ant-modal-content) {
    overflow: hidden;
  }
}

.video-preview {
  display: flex;
  height: 700px;
  
  .video-player {
    flex: 1;
    background: #000;
    position: relative;
    
    .player-wrapper {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      
      :deep(.art-player-wrapper) {
        width: 100% !important;
        height: 100% !important;
        max-height: 700px;
      }
    }
  }

  .video-info {
    width: 360px;
    padding: 24px;
    border-left: 1px solid #f0f0f0;
    overflow-y: auto;

    .title {
      margin: 0 0 16px;
      font-size: 20px;
      font-weight: 500;
      color: rgba(0, 0, 0, 0.85);
      line-height: 1.4;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      margin-bottom: 16px;
      
      .meta-item {
        margin-right: 24px;
        margin-bottom: 8px;
        color: rgba(0, 0, 0, 0.45);
        
        .anticon {
          margin-right: 8px;
        }
      }
    }

    .uploader {
      color: rgba(0, 0, 0, 0.65);
      font-size: 16px;
      
      .anticon {
        margin-right: 8px;
      }
    }

    .info-item {
      margin-bottom: 16px;
      
      .label {
        color: rgba(0, 0, 0, 0.45);
        margin-right: 8px;
        font-size: 14px;
      }

      .value {
        color: rgba(0, 0, 0, 0.85);
        font-size: 14px;
      }

      .description {
        margin-top: 8px;
        color: rgba(0, 0, 0, 0.65);
        line-height: 1.6;
        white-space: pre-wrap;
        font-size: 14px;
      }
    }

    .actions {
      margin-top: 32px;
      text-align: center;
    }

    .video-nav {
      margin-top: 24px;
      text-align: center;
      padding-top: 16px;
      border-top: 1px solid #f0f0f0;
    }
  }
}
</style> 