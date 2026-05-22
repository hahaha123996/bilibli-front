import request from '@/utils/request'

// 获取视频详情
export function getVideoDetail(id) {
  return request({
    url: `/video/${id}/detail`,
    method: 'get'
  })
}

// 点赞视频
export function likeVideo(id) {
  return request({
    url: `/video/${id}/like`,
    method: 'post'
  })
}

// 收藏视频
export function favoriteVideo(id) {
  return request({
    url: `/video/${id}/favorite`,
    method: 'post'
  })
}

// 获取视频评论
export function getVideoComments(id, params) {
  return request({
    url: `/video/${id}/comments`,
    method: 'get',
    params
  })
}

// 发表评论
export function postComment(videoId, data) {
  return request({
    url: `/video/${videoId}/comment`,
    method: 'post',
    data
  })
}

// 点赞评论
export function likeComment(videoId, commentId) {
  return request({
    url: `/video/${videoId}/comment/${commentId}/like`,
    method: 'post'
  })
}

// 获取推荐视频
export function getRecommendVideos(id, params) {
  return request({
    url: `/video/${id}/recommends`,
    method: 'get',
    params
  })
}

// 关注UP主
export function followUser(userId) {
  return request({
    url: `/user/${userId}/follow`,
    method: 'post'
  })
} 