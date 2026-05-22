import Mock from 'mockjs'

// 视频详情接口
Mock.mock(/\/video\/\d+$/, 'get', {
  code: 0,
  data: {
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    title: '示例视频标题',
    playCount: '@integer(1000, 10000)',
    uploadTime: '@datetime',
    description: '@paragraph',
    isLiked: false,
    likeCount: '@integer(0, 1000)',
    isCollected: false
  }
})

// VIP检查接口
Mock.mock(/\/video\/\d+\/check-vip/, 'get', {
  code: 0,
  data: {
    needVip: false,
    hasVip: false
  }
})

// 相关视频接口
Mock.mock(/\/video\/\d+\/related/, 'get', {
  code: 0,
  'data|5': [{
    'id|+1': 1,
    title: '@title(5, 10)',
    cover: '@image("200x112", "#000", "#fff", "Mock")',
    'playCount': '@integer(1000, 10000)',
    'uploadTime': '@datetime'
  }]
})

// 点赞接口
Mock.mock(/\/video\/\d+\/like/, 'post', {
  code: 0,
  message: '操作成功'
})

// 收藏接口
Mock.mock(/\/video\/\d+\/collect/, 'post', {
  code: 0,
  message: '操作成功'
})

// 添加视频列表接口
Mock.mock(/\/video\/list/, 'get', {
  code: 0,
  data: {
    list: [
      {
        id: 1,
        title: '2024年最新Vue3教程',
        coverUrl: 'https://picsum.photos/300/200',
        views: 12890,
        uploadTime: '2024-01-17 14:23'
      },
      {
        id: 2,
        title: 'React18实战项目开发',
        coverUrl: 'https://picsum.photos/300/200',
        views: 8976,
        uploadTime: '2024-01-17 13:45'
      },
      // ... 更多视频数据
    ],
    total: 10
  }
}) 