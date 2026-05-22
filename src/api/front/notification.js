import request from '@/utils/request'

// 获取消息列表
export function getNotifications(params) {
  return request({
    url: '/notification/list',
    method: 'get',
    params
  })
}

// 标记消息为已读
export function markAsRead(id) {
  return request({
    url: `/notification/${id}/read`,
    method: 'put'
  })
}

// 标记所有消息为已读
export function markAllAsRead() {
  return request({
    url: '/notification/read-all',
    method: 'put'
  })
}

// 获取未读消息数量
export function getUnreadCount() {
  return request({
    url: '/notification/unread-count',
    method: 'get'
  })
}

// 关注用户
export function followUser(userId) {
  return request({
    url: `/user/${userId}/follow`,
    method: 'post'
  })
} 