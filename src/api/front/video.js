import request from '@/utils/request'

// 获取视频列表
export function getVideoList(params) {
  return request({
    url: '/video/list',
    method: 'get',
    params
  })
}

// 获取视频详情
export function getVideoDetails(id) {
  return request({
    url: `/video/${id}`,
    method: 'get'
  })
}

// 获取相关视频
export function getRelatedVideos(videoId) {
  return request({
    url: `/video/${videoId}/related`,
    method: 'get'
  })
}

// 检查视频VIP权限
export function checkVideoVip(videoId) {
  return request({
    url: `/video/${videoId}/check-vip`,
    method: 'get'
  })
}

// 点赞视频
export function likeVideo(videoId) {
  return request({
    url: `/video/${videoId}/like`,
    method: 'post'
  })
}

// 收藏视频
export function collectVideo(videoId) {
  return request({
    url: `/video/${videoId}/collect`,
    method: 'post'
  })
} 