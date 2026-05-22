import { useUserStore } from '@/store/modules/user'

export function checkPermission(value) {
  if (value && value instanceof Array && value.length > 0) {
    const userStore = useUserStore()
    const { permissions } = userStore
    return permissions.some(permission => {
      return value.includes(permission) || permission === 'admin'
    })
  }
  return false
}

export function hasRole(role) {
  const userStore = useUserStore()
  const { roles } = userStore
  return roles.some(r => r === role || r === 'admin')
} 