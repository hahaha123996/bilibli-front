<template>
  <a-popover
    trigger="click"
    placement="bottomRight"
    :overlayStyle="{ width: '380px', padding: 0 }"
    @visibleChange="handleVisibleChange"
  >
    <template #content>
      <div class="notification-popover">
        <div class="notification-header">
          <div class="header-left">
            <h3>通知</h3>
            <a-badge :count="unreadCount" :offset="[8, 0]" />
          </div>
          <a-button type="link" @click="handleReadAll">全部已读</a-button>
        </div>
        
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
                    <div class="notification-icon">
                      <template v-if="item.type === 'audit'">
                        <audit-outlined />
                      </template>
                      <template v-else-if="item.type === 'system'">
                        <notification-outlined />
                      </template>
                      <template v-else-if="item.type === 'comment'">
                        <comment-outlined />
                      </template>
                      <template v-else-if="item.type === 'like'">
                        <like-outlined />
                      </template>
                    </div>
                    <div class="notification-content">
                      <div class="notification-title">{{ item.title }}</div>
                      <div class="notification-text">{{ item.content }}</div>
                      <div class="notification-time">{{ item.createTime }}</div>
                    </div>
                  </div>
                </a-list-item>
              </template>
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
    
    <div class="notification-trigger">
      <a-badge :count="unreadCount">
        <bell-outlined class="header-icon" />
      </a-badge>
    </div>
  </a-popover>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { message } from 'ant-design-vue'
import {
  BellOutlined,
  AuditOutlined,
  NotificationOutlined,
  CommentOutlined,
  LikeOutlined,
  InboxOutlined,
  RightOutlined
} from '@ant-design/icons-vue'
import {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead
} from '@/api/notification'

const loading = ref(false)
const notifications = ref([])
const unreadCount = ref(0)
const activeTab = ref('all')

// 获取消息列表
const fetchNotifications = async () => {
  try {
    loading.value = true
    const params = activeTab.value === 'unread' ? { read: false } : {}
    const res = await getNotifications(params)
    notifications.value = res.data
  } catch (error) {
    message.error('获取消息列表失败')
  } finally {
    loading.value = false
  }
}

// 获取未读消息数量
const fetchUnreadCount = async () => {
  try {
    const res = await getUnreadCount()
    unreadCount.value = res.data
  } catch (error) {
    console.error('获取未读消息数量失败', error)
  }
}

// 标记消息为已读
const handleRead = async (item) => {
  if (!item.read) {
    try {
      await markAsRead(item.id)
      item.read = true
      fetchUnreadCount()
    } catch (error) {
      message.error('标记已读失败')
    }
  }
}

// 标记所有消息为已读
const handleReadAll = async () => {
  try {
    await markAllAsRead()
    notifications.value.forEach(item => {
      item.read = true
    })
    unreadCount.value = 0
    message.success('已全部标记为已读')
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
  fetchUnreadCount()
})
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
          font-size: 16px;
          margin-right: 12px;
          margin-top: 2px;
          color: #1890ff;
        }
        
        .notification-content {
          flex: 1;
          min-width: 0;
          
          .notification-title {
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 4px;
            color: rgba(0, 0, 0, 0.85);
          }
          
          .notification-text {
            font-size: 13px;
            color: rgba(0, 0, 0, 0.45);
            margin-bottom: 4px;
            line-height: 1.5;
          }
          
          .notification-time {
            font-size: 12px;
            color: rgba(0, 0, 0, 0.25);
          }
        }
      }
    }
    
    .notification-empty {
      padding: 32px 0;
      text-align: center;
      color: rgba(0, 0, 0, 0.25);
      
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