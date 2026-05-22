export default [
  {
    url: '/api/profile/update',
    method: 'put',
    response: ({ body }) => {
      // 验证用户名是否已存在
      if (body.username && body.username !== 'admin') {
        const exists = userList.some(user => user.username === body.username)
        if (exists) {
          return {
            code: 1,
            message: '用户名已存在'
          }
        }
      }

      // 更新用户信息
      const user = userList.find(user => user.id === 1)  // 假设当前用户 ID 为 1
      if (user) {
        Object.assign(user, body)
        return {
          code: 0,
          message: '更新成功',
          data: user
        }
      }

      return {
        code: 1,
        message: '用户不存在'
      }
    }
  },
  {
    url: '/api/profile/password',
    method: 'put',
    response: ({ body }) => {
      const { oldPassword, newPassword } = body
      
      // 验证原密码
      if (oldPassword !== '123456') {
        return {
          code: 1,
          message: '原密码错误'
        }
      }

      // 更新密码
      return {
        code: 0,
        message: '密码修改成功'
      }
    }
  },
  {
    url: '/api/profile/avatar',
    method: 'post',
    response: () => {
      return {
        code: 0,
        message: '上传成功',
        data: {
          url: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png'
        }
      }
    }
  }
] 