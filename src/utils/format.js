// 格式化数字
export function formatNumber(num) {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(1) + '亿'
  }
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toString()
}

// 格式化日期
export function formatDate(date) {
  if (!date) return ''
  
  const now = new Date()
  const target = new Date(date)
  const diff = Math.floor((now - target) / 1000)
  
  if (diff < 60) {
    return '刚刚'
  }
  if (diff < 3600) {
    return Math.floor(diff / 60) + '分钟前'
  }
  if (diff < 86400) {
    return Math.floor(diff / 3600) + '小时前'
  }
  if (diff < 2592000) {
    return Math.floor(diff / 86400) + '天前'
  }
  
  return target.toLocaleDateString()
}

// 格式化时长
export function formatDuration(seconds) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`
} 