import request from '@/utils/request'

// 获取视频列表
export function getVideoList(params) {
  return request({
    url: '/video/list',
    method: 'get',
    params
  })
}

// 获取视频分类
export function getCategories() {
  return request({
    url: '/video/categories',
    method: 'get'
  })
}

// 更新视频信息
export function updateVideo(id, data) {
  return request({
    url: `/video/${id}`,
    method: 'put',
    data
  })
}

// 删除视频
export function deleteVideo(id) {
  return request({
    url: `/video/${id}`,
    method: 'delete'
  })
}

// 审核视频
export function auditVideo(id, status, reason) {
  return request({
    url: `/video/${id}/audit`,
    method: 'post',
    data: { 
      status,
      reason: reason?.reason,
      comment: reason?.comment
    }
  })
} 

export function getVideoDetails(id) {
  return request({
    url: `/video/${id}`,
    method: 'get'
  })
}

export function getRelatedVideos(videoId) {
  return request({
    url: `/video/${videoId}/related`,
    method: 'get'
  })
}

export function checkVideoVip(videoId) {
  return request({
    url: `/video/${videoId}/check-vip`,
    method: 'get'
  })
}

export function likeVideo(videoId) {
  return request({
    url: `/video/${videoId}/like`,
    method: 'post'
  })
}

export function collectVideo(videoId) {
  return request({
    url: `/video/${videoId}/collect`,
    method: 'post'
  })
}
