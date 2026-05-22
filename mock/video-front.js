export default [
  {
    url: '/api/video/:id/detail',
    method: 'get',
    response: ({ params }) => {
      return {
        code: 0,
        data: {
          id: parseInt(params.id),
          title: '示例视频标题',
          description: '这是一个示例视频描述，可以很长很长...',
          videoUrl: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-576p.mp4',
          coverUrl: 'https://picsum.photos/800/450',
          views: 12345,
          likes: 666,
          favorites: 88,
          shares: 23,
          comments: 45,
          uploadTime: '2024-01-18 12:34:56',
          isLiked: false,
          isFavorited: false,
          uploader: {
            id: 1,
            name: 'UP主昵称',
            avatar: 'https://picsum.photos/48/48',
            isVip: true,
            followers: 1234,
            isFollowed: false
          }
        }
      }
    }
  },
  {
    url: '/api/video/:id/comments',
    method: 'get',
    response: ({ query }) => {
      const { page = 1, pageSize = 10, sort = 'time' } = query
      const total = 45
      const list = Array(Math.min(pageSize, total - (page - 1) * pageSize))
        .fill(null)
        .map((_, index) => ({
          id: (page - 1) * pageSize + index + 1,
          content: `这是第${(page - 1) * pageSize + index + 1}条评论`,
          createTime: '2024-01-18 12:34:56',
          likes: Math.floor(Math.random() * 100),
          isLiked: false,
          user: {
            id: Math.floor(Math.random() * 1000),
            name: `用户${Math.floor(Math.random() * 1000)}`,
            avatar: 'https://picsum.photos/32/32',
            isVip: Math.random() > 0.8
          },
          replies: Math.random() > 0.7 ? [
            {
              id: Date.now(),
              content: '这是一条回复',
              createTime: '2024-01-18 12:35:00',
              likes: Math.floor(Math.random() * 50),
              isLiked: false,
              user: {
                id: Math.floor(Math.random() * 1000),
                name: '回复用户',
                avatar: 'https://picsum.photos/32/32',
                isVip: Math.random() > 0.8
              }
            }
          ] : []
        }))

      return {
        code: 0,
        data: {
          list,
          total,
          page: parseInt(page),
          pageSize: parseInt(pageSize)
        }
      }
    }
  },
  {
    url: '/api/video/:id/recommends',
    method: 'get',
    response: () => {
      return {
        code: 0,
        data: Array(10).fill(null).map((_, index) => ({
          id: index + 1,
          title: `推荐视频标题 ${index + 1}`,
          coverUrl: 'https://picsum.photos/160/90',
          duration: Math.floor(Math.random() * 3600),
          views: Math.floor(Math.random() * 100000),
          uploader: {
            id: Math.floor(Math.random() * 1000),
            name: `UP主${index + 1}`,
            isVip: Math.random() > 0.8
          }
        }))
      }
    }
  }
] 