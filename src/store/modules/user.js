import { defineStore } from 'pinia'
import { login, logout, getUserInfo } from '@/api/user'
import { updateUserInfo, updatePassword, updateAvatar } from '@/api/profile'
import { removeToken, setToken, getToken } from '@/utils/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken(),
    userInfo: null,
    permissions: [],
    roles: []
  }),

  getters: {
    isAdmin: (state) => {
      return state.roles.includes('admin')
    }
  },

  actions: {
    // 登录
    async login(userInfo) {
      try {
        const { username, password } = userInfo
        const res = await login({ username: username.trim(), password })
        const { token } = res.data
        setToken(token)
        this.token = token
        return Promise.resolve()
      } catch (error) {
        return Promise.reject(error)
      }
    },

    // 获取用户信息
    async getUserInfo() {
      try {
        const res = await getUserInfo()
        const { user, permissions, roles } = res.data
        this.userInfo = user
        this.permissions = permissions
        this.roles = roles
        return Promise.resolve({ user, permissions, roles })
      } catch (error) {
        return Promise.reject(error)
      }
    },

    // 登出
    async logout() {
      try {
        await logout()
        this.token = ''
        this.userInfo = null
        this.permissions = []
        this.roles = []
        removeToken()
        return Promise.resolve()
      } catch (error) {
        return Promise.reject(error)
      }
    },

    // 重置状态
    resetState() {
      this.token = ''
      this.userInfo = null
      this.permissions = []
      this.roles = []
    },

    // 更新用户信息
    async updateUserInfo(data) {
      try {
        const res = await updateUserInfo(data)
        this.userInfo = res.data
        return Promise.resolve(res)
      } catch (error) {
        return Promise.reject(error)
      }
    },

    // 更新密码
    async updatePassword(data) {
      try {
        const res = await updatePassword(data)
        return Promise.resolve(res)
      } catch (error) {
        return Promise.reject(error)
      }
    },

    // 更新头像
    async updateAvatar(data) {
      try {
        const res = await updateAvatar(data)
        if (this.userInfo) {
          this.userInfo.avatar = res.data.url
        }
        return Promise.resolve(res)
      } catch (error) {
        return Promise.reject(error)
      }
    },

    // 检查权限
    hasPermission(permission) {
      return this.permissions.includes('admin') || 
             this.permissions.includes(permission)
    },

    // 检查角色
    hasRole(role) {
      return this.roles.includes('admin') || 
             this.roles.includes(role)
    }
  }
}) 