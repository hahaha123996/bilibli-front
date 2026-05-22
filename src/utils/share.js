// 分享到微信
export function shareToWeChat(data) {
  // 实现微信分享
  console.log('分享到微信', data)
}

// 分享到微博
export function shareToWeibo(data) {
  const url = encodeURIComponent(window.location.href)
  const title = encodeURIComponent(data.title)
  window.open(`http://service.weibo.com/share/share.php?url=${url}&title=${title}`)
}

// 分享到QQ
export function shareToQQ(data) {
  const url = encodeURIComponent(window.location.href)
  const title = encodeURIComponent(data.title)
  window.open(`http://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${title}`)
}

// 复制链接
export function copyLink() {
  const url = window.location.href
  navigator.clipboard.writeText(url)
} 