let userList = [
  {
    id: 1,
    username: 'admin',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    roles: [{ id: 1, name: '管理员' }],
    status: true,
    isVip: true,
    vipExpireTime: '2025-01-01 00:00:00',
    email: 'admin@example.com',
    phone: '13800138000',
    lastLoginTime: '2024-01-17 14:23:00',
    createTime: '2024-01-01 12:00:00'
  },
  {
    id: 2,
    username: 'editor',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    roles: [{ id: 2, name: '编辑' }],
    status: true,
    isVip: true,
    vipExpireTime: '2024-12-31 23:59:59',
    email: 'editor@example.com',
    phone: '13800138001',
    lastLoginTime: '2024-01-17 13:45:00',
    createTime: '2024-01-02 13:00:00'
  },
  {
    id: 3,
    username: 'user1',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    roles: [{ id: 3, name: '普通用户' }],
    status: true,
    isVip: true,
    vipExpireTime: '2024-12-31 23:59:59',
    email: 'user1@example.com',
    phone: '13800138002',
    lastLoginTime: '2024-01-17 12:30:00',
    createTime: '2024-01-03 14:00:00'
  },
  {
    id: 4,
    username: 'user2',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    roles: [{ id: 3, name: '普通用户' }],
    status: false,
    isVip: true,
    vipExpireTime: '2024-12-31 23:59:59',
    email: 'user2@example.com',
    phone: '13800138003',
    lastLoginTime: '2024-01-16 15:20:00',
    createTime: '2024-01-04 10:00:00'
  },
  {
    id: 5,
    username: 'user3',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    roles: [{ id: 3, name: '普通用户' }],
    status: true,
    isVip: true,
    vipExpireTime: '2024-12-31 23:59:59',
    email: 'user3@example.com',
    phone: '13800138004',
    lastLoginTime: '2024-01-16 14:15:00',
    createTime: '2024-01-05 09:30:00'
  }
]

const roleList = [
  { id: 1, name: '管理员', code: 'admin', description: '系统管理员，拥有所有权限' },
  { id: 2, name: '编辑', code: 'editor', description: '内容编辑，负责内容管理' },
  { id: 3, name: '普通用户', code: 'user', description: '普通用户，基础功能访问' }
]

export default [
  {
    url: '/api/auth/login',
    method: 'post',
    response: ({ body }) => {
      const { username, password } = body
      if (username === 'admin' && password === '123456') {
        return {
          code: 0,
          data: {
            token: 'mock-token',
          },
          message: '登录成功'
        }
      }
      return {
        code: 1,
        message: '用户名或密码错误'
      }
    }
  },
  {
    url: '/api/auth/info',
    method: 'get',
    response: () => {
      return {
        code: 0,
        data: {
          user: {
            id: 1,
            username: 'admin',
            avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
            email: 'admin@example.com',
            phone: '13800138000',
            isVip: true,
            vipExpireTime: '2025-01-01 00:00:00'
          },
          permissions: ['admin', 'video:list', 'video:audit', 'video:category', 'user:list', 'user:role', 'system:setting'],
          roles: ['admin']
        }
      }
    }
  },
  {
    url: '/api/user/list',
    method: 'get',
    response: ({ query }) => {
      const { page = 1, pageSize = 10, keyword, status } = query
      let list = [...userList]
      
      if (keyword) {
        list = list.filter(item => 
          item.username.includes(keyword) ||
          item.email.includes(keyword) ||
          item.phone.includes(keyword)
        )
      }
      
      if (status !== undefined) {
        list = list.filter(item => item.status === (status === 'true'))
      }
      
      const start = (page - 1) * pageSize
      const end = start + pageSize
      
      return {
        code: 0,
        data: {
          list: list.slice(start, end),
          total: list.length
        }
      }
    }
  },
  {
    url: '/api/user/create',
    method: 'post',
    response: ({ body }) => {
      if (userList.some(user => user.username === body.username)) {
        return {
          code: 1,
          message: '用户名已存在'
        }
      }

      const id = Date.now()
      const roles = body.roleIds.map(roleId => 
        roleList.find(role => role.id === roleId)
      ).filter(Boolean)
      
      const newUser = {
        ...body,
        id,
        roles,
        avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
        lastLoginTime: '-',
        createTime: new Date().toLocaleString()
      }
      
      userList.push(newUser)
      return {
        code: 0,
        message: '创建成功'
      }
    }
  },
  {
    url: '/api/user/update/:id',
    method: 'put',
    response: ({ params, body }) => {
      const id = parseInt(params.id)
      const index = userList.findIndex(item => item.id === id)
      
      if (index > -1) {
        if (body.username !== userList[index].username && 
            userList.some(user => user.username === body.username)) {
          return {
            code: 1,
            message: '用户名已存在'
          }
        }

        const roles = body.roleIds.map(roleId => 
          roleList.find(role => role.id === roleId)
        ).filter(Boolean)
        
        userList[index] = {
          ...userList[index],
          ...body,
          roles
        }
        return {
          code: 0,
          message: '更新成功'
        }
      }
      return {
        code: 1,
        message: '用户不存在'
      }
    }
  },
  {
    url: '/api/user/delete/:id',
    method: 'delete',
    response: (options) => {
      try {
        const id = parseInt(options.url.split('/').pop())
        
        if (!id) {
          return {
            code: 1,
            message: '参数错误'
          }
        }

        const index = userList.findIndex(item => item.id === id)
        
        if (index === -1) {
          return {
            code: 1,
            message: '用户不存在'
          }
        }

        if (userList[index].username === 'admin') {
          return {
            code: 1,
            message: '不能删除超级管理员'
          }
        }
        
        userList.splice(index, 1)
        return {
          code: 0,
          message: '删除成功'
        }
      } catch (error) {
        console.error('Delete user error:', error)
        return {
          code: 1,
          message: '操作失败'
        }
      }
    }
  },
  {
    url: '/api/role/list',
    method: 'get',
    response: () => {
      return {
        code: 0,
        data: roleList
      }
    }
  },
  {
    url: '/api/user/status/:id',
    method: 'put',
    response: ({ params, body }) => {
      const id = parseInt(params.id)
      const user = userList.find(item => item.id === id)
      
      if (user) {
        if (user.username === 'admin' && !body.status) {
          return {
            code: 1,
            message: '不能禁用超级管理员'
          }
        }
        
        user.status = body.status
        return {
          code: 0,
          message: '更新成功'
        }
      }
      return {
        code: 1,
        message: '用户不存在'
      }
    }
  }
] 