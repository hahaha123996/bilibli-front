import request from '@/utils/request'

// 获取VIP信息
export function getVipInfo() {
  return request({
    url: '/vip/info',
    method: 'get'
  })
}

// 创建VIP订单
export function createVipOrder(data) {
  return request({
    url: '/vip/order/create',
    method: 'post',
    data
  })
}

// 支付订单
export function payOrder(orderId, data) {
  return request({
    url: `/vip/order/${orderId}/pay`,
    method: 'post',
    data
  })
}

// 检查视频VIP权限
export function checkVideoVip(videoId) {
  return request({
    url: `/video/${videoId}/check-vip`,
    method: 'get'
  })
} 