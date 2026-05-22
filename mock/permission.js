let roleList = [
  {
    id: 1,
    name: '超级管理员',
    code: 'admin',
    description: '系统超级管理员，拥有所有权限',
    permissions: ['video:list', 'video:audit', 'video:category', 'user:list', 'user:role', 'system:setting']
  },
  {
    id: 2,
    name: '内容管理员',
    code: 'content',
    description: '负责内容管理和审核',
    permissions: ['video:list', 'video:audit', 'video:category']
  },
  {
    id: 3,
    name: '普通用户',
    code: 'user',
    description: '普通用户，基础功能访问',
    permissions: ['video:list']
  }
]

export default [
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
    url: '/api/role/create',
    method: 'post',
    response: ({ body }) => {
      if (roleList.some(role => role.code === body.code)) {
        return {
          code: 1,
          message: '角色编码已存在'
        }
      }

      const id = Date.now()
      const newRole = {
        ...body,
        id
      }
      roleList.push(newRole)
      return {
        code: 0,
        message: '创建成功'
      }
    }
  },
  {
    url: '/api/role/:id',
    method: 'put',
    response: ({ params, body }) => {
      const id = parseInt(params.id)
      const index = roleList.findIndex(item => item.id === id)
      
      if (index === -1) {
        return {
          code: 1,
          message: '角色不存在'
        }
      }

      if (body.code !== roleList[index].code && 
          roleList.some(role => role.code === body.code)) {
        return {
          code: 1,
          message: '角色编码已存在'
        }
      }

      roleList[index] = {
        ...roleList[index],
        ...body
      }
      return {
        code: 0,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/role/:id',
    method: 'delete',
    response: ({ params }) => {
      const id = parseInt(params.id)
      const index = roleList.findIndex(item => item.id === id)
      
      if (index === -1) {
        return {
          code: 1,
          message: '角色不存在'
        }
      }

      if (roleList[index].code === 'admin') {
        return {
          code: 1,
          message: '不能删除超级管理员角色'
        }
      }

      roleList.splice(index, 1)
      return {
        code: 0,
        message: '删除成功'
      }
    }
  }
] 