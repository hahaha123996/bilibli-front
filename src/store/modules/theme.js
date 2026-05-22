import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    currentTheme: 'default'
  }),

  actions: {
    changeTheme(themeName) {
      this.currentTheme = themeName
      localStorage.setItem('theme', themeName)
    }
  }
}) 