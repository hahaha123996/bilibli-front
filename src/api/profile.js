import request from '@/utils/request'

// 更新用户信息
export function updateUserInfo(data) {
  return request({
    url: '/profile/update',
    method: 'put',
    data
  })
}

// 更新密码
export function updatePassword(data) {
  return request({
    url: '/profile/password',
    method: 'put',
    data
  })
}

// 更新头像
export function updateAvatar(data) {
  return request({
    url: '/profile/avatar',
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data
  })
} 