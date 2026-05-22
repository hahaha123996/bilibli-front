import request from '@/utils/request'

// 获取视频列表（管理员）
export function getVideoList(params) {
  return request({
    url: '/admin/video/list',
    method: 'get',
    params
  })
}

// 获取视频分类
export function getCategories() {
  return request({
    url: '/admin/video/categories',
    method: 'get'
  })
}

// 更新视频信息
export function updateVideo(id, data) {
  return request({
    url: `/admin/video/${id}`,
    method: 'put',
    data
  })
}

// 删除视频
export function deleteVideo(id) {
  return request({
    url: `/admin/video/${id}`,
    method: 'delete'
  })
}

// 审核视频
export function auditVideo(id, status, reason) {
  return request({
    url: `/admin/video/${id}/audit`,
    method: 'post',
    data: { 
      status,
      reason: reason?.reason,
      comment: reason?.comment
    }
  })
} 