import Mock from 'mockjs'

// 未读消息数量
Mock.mock('/notification/unread/count', 'get', {
  code: 0,
  data: {
    count: '@integer(0, 99)'
  }
})

// 动态消息数量
Mock.mock('/notification/dynamic/count', 'get', {
  code: 0,
  data: {
    count: '@integer(0, 99)'
  }
})

// 消息列表
Mock.mock('/notification/list', 'get', {
  code: 0,
  'data|10': [{
    'id|+1': 1,
    'type|1': ['system', 'comment', 'like', 'follow'],
    'title': '@sentence(10, 20)',
    'content': '@paragraph(1, 3)',
    'isRead': '@boolean',
    'createTime': '@datetime'
  }]
})

// 标记已读
Mock.mock('/notification/read', 'post', {
  code: 0,
  message: '操作成功'
}) 