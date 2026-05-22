let categoryList = [
  {
    id: 1,
    name: '娱乐',
    description: '娱乐视频',
    sort: 1,
    videoCount: 156,
    createTime: '2024-01-01 12:00:00'
  },
  {
    id: 2,
    name: '教育',
    description: '教育视频',
    sort: 2,
    videoCount: 289,
    createTime: '2024-01-02 13:00:00'
  },
  {
    id: 3,
    name: '科技',
    description: '科技视频',
    sort: 3,
    videoCount: 145,
    createTime: '2024-01-03 14:00:00'
  },
  {
    id: 4,
    name: '生活',
    description: '生活视频',
    sort: 4,
    videoCount: 234,
    createTime: '2024-01-04 15:00:00'
  },
  {
    id: 5,
    name: '游戏',
    description: '游戏视频',
    sort: 5,
    videoCount: 321,
    createTime: '2024-01-05 16:00:00'
  }
]

export default [
  {
    url: '/api/category/list',
    method: 'get',
    response: ({ query }) => {
      const { keyword } = query
      let list = [...categoryList]
      
      if (keyword) {
        list = list.filter(item => 
          item.name.includes(keyword) || 
          item.description.includes(keyword)
        )
      }
      
      // 按照 sort 字段排序
      list.sort((a, b) => a.sort - b.sort)
      
      return {
        code: 0,
        data: list
      }
    }
  },
  {
    url: '/api/category/create',
    method: 'post',
    response: ({ body }) => {
      if (!body) {
        return {
          code: 1,
          message: '参数错误'
        }
      }

      const id = Date.now()
      const newCategory = {
        ...body,
        id,
        videoCount: 0,
        createTime: new Date().toLocaleString()
      }
      categoryList.push(newCategory)
      return {
        code: 0,
        message: '创建成功'
      }
    }
  },
  {
    url: '/api/category/:id',
    method: 'put',
    response: ({ params, body }) => {
      if (!params || !params.id || !body) {
        return {
          code: 1,
          message: '参数错误'
        }
      }

      try {
        const id = parseInt(params.id)
        const index = categoryList.findIndex(item => item.id === id)
        if (index > -1) {
          // 保留原有的 videoCount 和 createTime
          const { videoCount, createTime } = categoryList[index]
          categoryList[index] = { 
            ...categoryList[index], 
            ...body,
            id,  // 确保 ID 不变
            videoCount,
            createTime
          }
          return {
            code: 0,
            message: '更新成功'
          }
        }
        return {
          code: 1,
          message: '分类不存在'
        }
      } catch (error) {
        return {
          code: 1,
          message: '参数错误'
        }
      }
    }
  },
  {
    url: '/api/category/:id',
    method: 'delete',
    response: ({ params }) => {
      if (!params || !params.id) {
        return {
          code: 1,
          message: '参数错误'
        }
      }

      try {
        const id = parseInt(params.id)
        const category = categoryList.find(item => item.id === id)
        
        if (!category) {
          return {
            code: 1,
            message: '分类不存在'
          }
        }
        
        if (category.videoCount > 0) {
          return {
            code: 1,
            message: '该分类下还有视频，不能删除'
          }
        }
        
        categoryList = categoryList.filter(item => item.id !== id)
        return {
          code: 0,
          message: '删除成功'
        }
      } catch (error) {
        return {
          code: 1,
          message: '参数错误'
        }
      }
    }
  }
] 