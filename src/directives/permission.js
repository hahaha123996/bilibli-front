import { useUserStore } from '@/store/modules/user'

export const permission = {
  mounted(el, binding) {
    const { value } = binding
    const userStore = useUserStore()
    const { permissions } = userStore

    if (value && value instanceof Array && value.length > 0) {
      const hasPermission = permissions.some(permission => {
        return value.includes(permission) || permission === 'admin'
      })

      if (!hasPermission) {
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      throw new Error('need permissions! Like v-permission="[\'admin\',\'editor\']"')
    }
  }
} 