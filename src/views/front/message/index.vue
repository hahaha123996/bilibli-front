<template>
  <div class="message-page">
    <div class="message-container">
      <!-- 消息类型导航 -->
      <div class="message-nav">
        <a-menu
          v-model:selectedKeys="selectedKeys"
          mode="inline"
          @select="handleTypeSelect"
        >
          <a-menu-item key="all">
            <template #icon><inbox-outlined /></template>
            全部消息
          </a-menu-item>
          <a-menu-item key="like">
            <template #icon><like-outlined /></template>
            点赞提醒
          </a-menu-item>
          <a-menu-item key="comment">
            <template #icon><comment-outlined /></template>
            评论提醒
          </a-menu-item>
          <a-menu-item key="follow">
            <template #icon><user-add-outlined /></template>
            关注提醒
          </a-menu-item>
          <a-menu-item key="system">
            <template #icon><notification-outlined /></template>
            系统通知
          </a-menu-item>
        </a-menu>
      </div>

      <!-- 消息列表 -->
      <div class="message-content">
        <div class="message-header">
          <h2>{{ getTypeTitle(activeType) }}</h2>
          <a-button type="link" @click="handleReadAll">全部已读</a-button>
        </div>

        <a-list
          class="message-list"
          :data-source="messages"
          :loading="loading"
        >
          <template #renderItem="{ item }">
            <a-list-item>
              <div
                class="message-item"
                :class="{ unread: !item.read }"
                @click="handleRead(item)"
              >
                <!-- 点赞通知 -->
                <template v-if="item.type === 'like'">
                  <div class="message-icon like">
                    <like-outlined />
                  </div>
                  <div class="message-content">
                    <div class="message-user">
                      <a-avatar :size="24" :src="item.user.avatar" />
                      <span class="username">{{ item.user.name }}</span>
                    </div>
                    <div class="message-detail">
                      赞了你的视频《{{ item.video.title }}》
                    </div>
                    <div class="message-time">{{ formatDate(item.createTime) }}</div>
                  </div>
                  <div class="message-target">
                    <img :src="item.video.coverUrl" :alt="item.video.title">
                  </div>
                </template>

                <!-- 评论通知 -->
                <template v-else-if="item.type === 'comment'">
                  <div class="message-icon comment">
                    <comment-outlined />
                  </div>
                  <div class="message-content">
                    <div class="message-user">
                      <a-avatar :size="24" :src="item.user.avatar" />
                      <span class="username">{{ item.user.name }}</span>
                    </div>
                    <div class="message-detail">
                      评论了你的视频《{{ item.video.title }}》
                      <div class="comment-content">{{ item.comment.content }}</div>
                    </div>
                    <div class="message-time">{{ formatDate(item.createTime) }}</div>
                  </div>
                  <div class="message-target">
                    <img :src="item.video.coverUrl" :alt="item.video.title">
                  </div>
                </template>

                <!-- 关注通知 -->
                <template v-else-if="item.type === 'follow'">
                  <div class="message-icon follow">
                    <user-add-outlined />
                  </div>
                  <div class="message-content">
                    <div class="message-user">
                      <a-avatar :size="24" :src="item.user.avatar" />
                      <span class="username">{{ item.user.name }}</span>
                    </div>
                    <div class="message-detail">
                      关注了你
                    </div>
                    <div class="message-time">{{ formatDate(item.createTime) }}</div>
                  </div>
                  <div class="message-action">
                    <a-button 
                      size="small"
                      :type="item.user.isFollowed ? 'default' : 'primary'"
                      @click.stop="handleFollow(item)"
                    >
                      {{ item.user.isFollowed ? '已关注' : '关注' }}
                    </a-button>
                  </div>
                </template>

                <!-- 系统通知 -->
                <template v-else-if="item.type === 'system'">
                  <div class="message-icon system">
                    <notification-outlined />
                  </div>
                  <div class="message-content">
                    <div class="message-title">{{ item.title }}</div>
                    <div class="message-detail">{{ item.content }}</div>
                    <div class="message-time">{{ formatDate(item.createTime) }}</div>
                  </div>
                </template>
              </div>
            </a-list-item>
          </template>

          <!-- 空状态 -->
          <template #empty>
            <div class="empty-message">
              <inbox-outlined />
              <p>暂无消息</p>
            </div>
          </template>
        </a-list>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import {
  InboxOutlined,
  LikeOutlined,
  CommentOutlined,
  UserAddOutlined,
  NotificationOutlined
} from '@ant-design/icons-vue'
import { formatDate } from '@/utils/format'
import { getNotifications, markAsRead, markAllAsRead, followUser } from '@/api/front/notification'

const router = useRouter()
const loading = ref(false)
const activeType = ref('all')
const selectedKeys = ref([activeType.value])
const messages = ref([])

// 获取类型标题
const getTypeTitle = (type) => {
  const titles = {
    all: '全部消息',
    like: '点赞提醒',
    comment: '评论提醒',
    follow: '关注提醒',
    system: '系统通知'
  }
  return titles[type] || '全部消息'
}

// 处理类型选择
const handleTypeSelect = ({ key }) => {
  activeType.value = key
  selectedKeys.value = [key]
  fetchMessages()
}

// 获取消息列表
const fetchMessages = async () => {
  try {
    loading.value = true
    const res = await getNotifications({ type: activeType.value })
    messages.value = res.data
  } catch (error) {
    message.error('获取消息失败')
  } finally {
    loading.value = false
  }
}

// 标记消息为已读
const handleRead = async (item) => {
  if (!item.read) {
    try {
      await markAsRead(item.id)
      item.read = true
      
      // 处理点击后的跳转
      if (item.type === 'like' || item.type === 'comment') {
        router.push(`/video/${item.video.id}`)
      } else if (item.type === 'follow') {
        router.push(`/user/${item.user.id}`)
      }
    } catch (error) {
      message.error('操作失败')
    }
  }
}

// 全部标记为已读
const handleReadAll = async () => {
  try {
    await markAllAsRead()
    messages.value.forEach(item => {
      item.read = true
    })
    message.success('已全部标记为已读')
  } catch (error) {
    message.error('操作失败')
  }
}

// 关注用户
const handleFollow = async (item) => {
  try {
    await followUser(item.user.id)
    item.user.isFollowed = !item.user.isFollowed
    message.success(item.user.isFollowed ? '关注成功' : '已取消关注')
  } catch (error) {
    message.error('操作失败')
  }
}

onMounted(() => {
  fetchMessages()
})
</script>

<style lang="less" scoped>
.message-page {
  padding: 24px;
  background: #f6f7f8;
  min-height: calc(100vh - 64px);

  .message-container {
    max-width: 1280px;
    margin: 0 auto;
    display: flex;
    gap: 24px;
    background: #fff;
    border-radius: 8px;
    padding: 24px;

    .message-nav {
      width: 200px;
      border-right: 1px solid #f0f0f0;
    }

    .message-content {
      flex: 1;
      min-width: 0;

      .message-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid #f0f0f0;

        h2 {
          margin: 0;
          font-size: 20px;
          font-weight: 500;
        }
      }

      .message-list {
        .message-item {
          display: flex;
          align-items: flex-start;
          padding: 16px;
          cursor: pointer;
          transition: all 0.3s;
          border-radius: 4px;
          
          &:hover {
            background: #fafafa;
          }
          
          &.unread {
            background: #f0f7ff;
            
            &:hover {
              background: #e6f4ff;
            }
          }

          .message-icon {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 12px;
            font-size: 16px;
            color: #fff;

            &.like {
              background: #ff4d4f;
            }

            &.comment {
              background: #1890ff;
            }

            &.follow {
              background: #52c41a;
            }

            &.system {
              background: #faad14;
            }
          }
          
          .message-content {
            flex: 1;
            min-width: 0;
            
            .message-user {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 4px;

              .username {
                font-weight: 500;
                color: #333;
              }
            }

            .message-title {
              font-weight: 500;
              margin-bottom: 4px;
            }
            
            .message-detail {
              font-size: 14px;
              color: rgba(0, 0, 0, 0.65);
              margin-bottom: 4px;
              line-height: 1.5;

              .comment-content {
                margin-top: 4px;
                padding: 8px;
                background: #f5f5f5;
                border-radius: 4px;
                color: #333;
              }
            }
            
            .message-time {
              font-size: 12px;
              color: rgba(0, 0, 0, 0.45);
            }
          }

          .message-target {
            width: 120px;
            height: 67px;
            margin-left: 12px;
            border-radius: 4px;
            overflow: hidden;

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }

          .message-action {
            margin-left: 12px;
          }
        }
      }

      .empty-message {
        padding: 48px 0;
        text-align: center;
        color: rgba(0, 0, 0, 0.45);
        
        .anticon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        
        p {
          margin: 0;
          font-size: 14px;
        }
      }
    }
  }
}
</style> 
