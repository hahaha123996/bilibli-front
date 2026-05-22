let notifications = [
  {
    id: 1,
    type: 'like',
    read: false,
    createTime: '2024-01-18 12:34:56',
    user: {
      id: 1,
      name: '用户1',
      avatar: 'https://picsum.photos/32/32'
    },
    video: {
      id: 1,
      title: '示例视频标题1',
      coverUrl: 'https://picsum.photos/120/67'
    }
  },
  {
    id: 2,
    type: 'comment',
    read: false,
    createTime: '2024-01-18 12:30:00',
    user: {
      id: 2,
      name: '用户2',
      avatar: 'https://picsum.photos/32/32'
    },
    video: {
      id: 2,
      title: '示例视频标题2',
      coverUrl: 'https://picsum.photos/120/67'
    },
    comment: {
      content: '这是一条评论内容'
    }
  },
  {
    id: 3,
    type: 'follow',
    read: false,
    createTime: '2024-01-18 12:00:00',
    user: {
      id: 3,
      name: '用户3',
      avatar: 'https://picsum.photos/32/32',
      isFollowed: false
    }
  },
  {
    id: 4,
    type: 'system',
    read: true,
    createTime: '2024-01-18 10:00:00',
    title: '系统通知',
    content: '这是一条系统通知内容'
  }
]

export default [
  {
    url: '/api/notification/list',
    method: 'get',
    response: ({ query }) => {
      const { type } = query
      let list = [...notifications]
      
      if (type && type !== 'all') {
        list = list.filter(item => item.type === type)
      }
      
      return {
        code: 0,
        data: list
      }
    }
  },
  {
    url: '/api/notification/unread-count',
    method: 'get',
    response: () => {
      const count = notifications.filter(item => !item.read).length
      return {
        code: 0,
        data: count
      }
    }
  },
  {
    url: '/api/notification/:id/read',
    method: 'put',
    response: ({ params }) => {
      const notification = notifications.find(item => item.id === parseInt(params.id))
      if (notification) {
        notification.read = true
        return {
          code: 0,
          message: '标记成功'
        }
      }
      return {
        code: 1,
        message: '通知不存在'
      }
    }
  },
  {
    url: '/api/notification/read-all',
    method: 'put',
    response: () => {
      notifications.forEach(item => {
        item.read = true
      })
      return {
        code: 0,
        message: '标记成功'
      }
    }
  },
  {
    url: '/api/user/:id/follow',
    method: 'post',
    response: ({ params }) => {
      const notifications = notifications.filter(item => 
        item.type === 'follow' && item.user.id === parseInt(params.id)
      )
      notifications.forEach(item => {
        item.user.isFollowed = !item.user.isFollowed
      })
      return {
        code: 0,
        message: '操作成功'
      }
    }
  }
] 