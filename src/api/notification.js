import request from '@/utils/request'

// 获取未读消息数量
export function getUnreadCount() {
  return request({
    url: '/notification/unread/count',
    method: 'get'
  })
}

// 获取消息列表
export function getNotifications(params) {
  return request({
    url: '/notification/list',
    method: 'get',
    params
  })
}

// 标记消息为已读
export function markAsRead(ids) {
  return request({
    url: '/notification/read',
    method: 'post',
    data: { ids }
  })
}

// 获取动态消息数量
export function getDynamicCount() {
  return request({
    url: '/notification/dynamic/count',
    method: 'get'
  })
} 