let orders = []

export default [
  {
    url: '/api/vip/info',
    method: 'get',
    response: () => {
      return {
        code: 0,
        data: {
          isVip: true,
          expireTime: '2024-12-31 23:59:59',
          level: 1,
          benefits: [
            '无限观看VIP视频',
            '1080P高清画质',
            '会员专属标识',
            '无广告观看'
          ]
        }
      }
    }
  },
  {
    url: '/api/vip/order/create',
    method: 'post',
    response: ({ body }) => {
      const orderId = Date.now().toString()
      const order = {
        id: orderId,
        ...body,
        status: 'pending',
        createTime: new Date().toLocaleString()
      }
      orders.push(order)
      return {
        code: 0,
        data: {
          orderId
        }
      }
    }
  },
  {
    url: '/api/vip/order/:id/pay',
    method: 'post',
    response: ({ params }) => {
      const order = orders.find(o => o.id === params.id)
      if (order) {
        order.status = 'paid'
        order.payTime = new Date().toLocaleString()
        return {
          code: 0,
          message: '支付成功'
        }
      }
      return {
        code: 1,
        message: '订单不存在'
      }
    }
  }
] 