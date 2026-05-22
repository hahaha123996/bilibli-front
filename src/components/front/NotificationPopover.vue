<template>
  <a-popover
    trigger="click"
    placement="bottomRight"
    :overlayStyle="{ width: '380px', padding: 0 }"
    @visibleChange="handleVisibleChange"
  >
    <template #content>
      <div class="notification-popover">
        <!-- 通知头部 -->
        <div class="notification-header">
          <div class="header-left">
            <h3>消息通知</h3>
            <a-badge :count="unreadCount" :offset="[8, 0]" />
          </div>
          <div class="header-right">
            <a-button type="link" @click="handleReadAll">全部已读</a-button>
          </div>
        </div>

        <!-- 通知类型切换 -->
        <div class="notification-tabs">
          <a-tabs v-model:activeKey="activeTab">
            <a-tab-pane key="all" tab="全部" />
            <a-tab-pane key="like" tab="点赞" />
            <a-tab-pane key="comment" tab="评论" />
            <a-tab-pane key="follow" tab="关注" />
            <a-tab-pane key="system" tab="系统" />
          </a-tabs>
        </div>
        
        <!-- 通知列表 -->
        <div class="notification-content">
          <a-spin :spinning="loading">
            <a-list
              class="notification-list"
              :data-source="notifications"
              :split="true"
            >
              <template #renderItem="{ item }">
                <a-list-item>
                  <div
                    class="notification-item"
                    :class="{ unread: !item.read }"
                    @click="handleRead(item)"
                  >
                    <!-- 点赞通知 -->
                    <template v-if="item.type === 'like'">
                      <div class="notification-icon like">
                        <like-outlined />
                      </div>
                      <div class="notification-content">
                        <div class="notification-user">
                          <a-avatar :size="24" :src="item.user.avatar" />
                          <span class="username">{{ item.user.name }}</span>
                        </div>
                        <div class="notification-detail">
                          赞了你的视频《{{ item.video.title }}》
                        </div>
                        <div class="notification-time">{{ formatDate(item.createTime) }}</div>
                      </div>
                      <div class="notification-target">
                        <img :src="item.video.coverUrl" :alt="item.video.title">
                      </div>
                    </template>

                    <!-- 评论通知 -->
                    <template v-else-if="item.type === 'comment'">
                      <div class="notification-icon comment">
                        <comment-outlined />
                      </div>
                      <div class="notification-content">
                        <div class="notification-user">
                          <a-avatar :size="24" :src="item.user.avatar" />
                          <span class="username">{{ item.user.name }}</span>
                        </div>
                        <div class="notification-detail">
                          评论了你的视频《{{ item.video.title }}》
                          <div class="comment-content">{{ item.comment.content }}</div>
                        </div>
                        <div class="notification-time">{{ formatDate(item.createTime) }}</div>
                      </div>
                      <div class="notification-target">
                        <img :src="item.video.coverUrl" :alt="item.video.title">
                      </div>
                    </template>

                    <!-- 关注通知 -->
                    <template v-else-if="item.type === 'follow'">
                      <div class="notification-icon follow">
                        <user-add-outlined />
                      </div>
                      <div class="notification-content">
                        <div class="notification-user">
                          <a-avatar :size="24" :src="item.user.avatar" />
                          <span class="username">{{ item.user.name }}</span>
                        </div>
                        <div class="notification-detail">
                          关注了你
                        </div>
                        <div class="notification-time">{{ formatDate(item.createTime) }}</div>
                      </div>
                      <div class="notification-action">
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
                      <div class="notification-icon system">
                        <notification-outlined />
                      </div>
                      <div class="notification-content">
                        <div class="notification-title">{{ item.title }}</div>
                        <div class="notification-detail">{{ item.content }}</div>
                        <div class="notification-time">{{ formatDate(item.createTime) }}</div>
                      </div>
                    </template>
                  </div>
                </a-list-item>
              </template>

              <!-- 空状态 -->
              <template #empty>
                <div class="notification-empty">
                  <inbox-outlined />
                  <p>暂无消息</p>
                </div>
              </template>
            </a-list>
          </a-spin>
        </div>
      </div>
    </template>
    
    <!-- 触发器 -->
    <div class="notification-trigger" @click="handleIconClick">
      <a-badge :count="unreadCount">
        <bell-outlined class="header-icon" />
      </a-badge>
    </div>
  </a-popover>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import {
  BellOutlined,
  LikeOutlined,
  CommentOutlined,
  UserAddOutlined,
  NotificationOutlined,
  InboxOutlined
} from '@ant-design/icons-vue'
import { formatDate } from '@/utils/format'

const router = useRouter()
const loading = ref(false)
const activeTab = ref('all')
const notifications = ref([])
const unreadCount = ref(0)

// 获取消息列表
const fetchNotifications = async () => {
  try {
    loading.value = true
    // TODO: 调用获取消息列表的 API
    await new Promise(resolve => setTimeout(resolve, 1000))
    notifications.value = [
      {
        id: 1,
        type: 'like',
        read: false,
        createTime: '2024-01-18 12:34:56',
        user: {
          name: '用户1',
          avatar: 'https://picsum.photos/32/32'
        },
        video: {
          title: '示例视频标题',
          coverUrl: 'https://picsum.photos/120/67'
        }
      },
      {
        id: 2,
        type: 'comment',
        read: false,
        createTime: '2024-01-18 12:30:00',
        user: {
          name: '用户2',
          avatar: 'https://picsum.photos/32/32'
        },
        video: {
          title: '示例视频标题',
          coverUrl: 'https://picsum.photos/120/67'
        },
        comment: {
          content: '这是一条评论内容'
        }
      },
      {
        id: 3,
        type: 'follow',
        read: false,
        createTime: '2024-01-18 12:00:00',
        user: {
          name: '用户3',
          avatar: 'https://picsum.photos/32/32',
          isFollowed: false
        }
      },
      {
        id: 4,
        type: 'system',
        read: true,
        createTime: '2024-01-18 10:00:00',
        title: '系统通知',
        content: '这是一条系统通知内容'
      }
    ]
    unreadCount.value = notifications.value.filter(item => !item.read).length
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
      // TODO: 调用标记已读的 API
      item.read = true
      unreadCount.value--
      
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
    // TODO: 调用全部标记已读的 API
    notifications.value.forEach(item => {
      item.read = true
    })
    unreadCount.value = 0
    message.success('已全部标记为已读')
  } catch (error) {
    message.error('操作失败')
  }
}

// 关注用户
const handleFollow = async (item) => {
  try {
    // TODO: 调用关注用户的 API
    item.user.isFollowed = !item.user.isFollowed
    message.success(item.user.isFollowed ? '关注成功' : '已取消关注')
  } catch (error) {
    message.error('操作失败')
  }
}

// 处理弹出层显示变化
const handleVisibleChange = (visible) => {
  if (visible) {
    fetchNotifications()
  }
}

// 监听标签页切换
watch(activeTab, () => {
  fetchNotifications()
})

// 初始化
onMounted(() => {
  fetchNotifications()
})

// 添加图标点击处理
const handleIconClick = (event) => {
  // 阻止事件冒泡，避免触发 popover
  event.stopPropagation()
  router.push('/message')
}
</script>

<style lang="less" scoped>
.notification-popover {
  background: #fff;
  
  .notification-header {
    padding: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
    
    .header-left {
      display: flex;
      align-items: center;
      
      h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 500;
        margin-right: 8px;
      }
    }
  }

  .notification-tabs {
    :deep(.ant-tabs-nav) {
      margin-bottom: 0;
    }
  }
  
  .notification-content {
    max-height: 400px;
    overflow-y: auto;
    
    .notification-list {
      .notification-item {
        display: flex;
        align-items: flex-start;
        padding: 12px 16px;
        cursor: pointer;
        transition: all 0.3s;
        position: relative;
        
        &:hover {
          background: #fafafa;
        }
        
        &.unread {
          background: #f0f7ff;
          
          &:hover {
            background: #e6f4ff;
          }
          
          &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 3px;
            background: #1890ff;
          }
        }

        .notification-icon {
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
        
        .notification-content {
          flex: 1;
          min-width: 0;
          
          .notification-user {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 4px;

            .username {
              font-weight: 500;
              color: #333;
            }
          }

          .notification-title {
            font-weight: 500;
            margin-bottom: 4px;
          }
          
          .notification-detail {
            font-size: 13px;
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
          
          .notification-time {
            font-size: 12px;
            color: rgba(0, 0, 0, 0.45);
          }
        }

        .notification-target {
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

        .notification-action {
          margin-left: 12px;
        }
      }
    }
    
    .notification-empty {
      padding: 32px 0;
      text-align: center;
      color: rgba(0, 0, 0, 0.45);
      
      .anticon {
        font-size: 24px;
        margin-bottom: 8px;
      }
      
      p {
        margin: 0;
        font-size: 14px;
      }
    }
  }
}

.notification-trigger {
  display: inline-block;
  cursor: pointer;
  padding: 0 12px;
  
  .header-icon {
    font-size: 16px;
    padding: 4px;
    color: rgba(0, 0, 0, 0.65);
  }
  
  &:hover .header-icon {
    color: #1890ff;
  }
}
</style> 