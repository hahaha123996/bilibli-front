<template>
  <div class="vip-page">
    <!-- VIP 特权介绍 -->
    <a-card class="vip-intro" :bordered="false">
      <h2>VIP 会员特权</h2>
      <a-row :gutter="24">
        <a-col :span="6" v-for="(privilege, index) in privileges" :key="index">
          <div class="privilege-item">
            <div class="privilege-icon">
              <component :is="privilege.icon" />
            </div>
            <h3>{{ privilege.title }}</h3>
            <p>{{ privilege.description }}</p>
          </div>
        </a-col>
      </a-row>
    </a-card>

    <!-- VIP 套餐选择 -->
    <a-card class="vip-plans" :bordered="false">
      <h2>开通 VIP</h2>
      <a-row :gutter="24">
        <a-col :span="8" v-for="plan in plans" :key="plan.id">
          <div 
            class="plan-card" 
            :class="{ active: selectedPlan === plan.id }"
            @click="selectedPlan = plan.id"
          >
            <div class="plan-header">
              <h3>{{ plan.name }}</h3>
              <div class="plan-price">
                <span class="currency">¥</span>
                <span class="amount">{{ plan.price }}</span>
                <span class="period">/{{ plan.period }}</span>
              </div>
            </div>
            <div class="plan-content">
              <ul>
                <li v-for="(feature, index) in plan.features" :key="index">
                  <check-outlined /> {{ feature }}
                </li>
              </ul>
            </div>
            <div class="plan-footer">
              <a-button 
                type="primary" 
                :block="true"
                :class="{ 'active-btn': selectedPlan === plan.id }"
                @click="handleBuy(plan)"
              >
                立即开通
              </a-button>
            </div>
          </div>
        </a-col>
      </a-row>
    </a-card>

    <!-- 支付模态框 -->
    <a-modal
      v-model:visible="paymentVisible"
      title="确认支付"
      :footer="null"
      @cancel="handlePaymentCancel"
    >
      <div class="payment-content">
        <div class="payment-info">
          <p>订单金额：<span class="price">¥{{ currentPlan?.price }}</span></p>
          <p>开通时长：{{ currentPlan?.period }}</p>
        </div>
        <div class="payment-methods">
          <h3>选择支付方式</h3>
          <div class="method-list">
            <div 
              v-for="method in paymentMethods" 
              :key="method.id"
              class="method-item"
              :class="{ active: selectedMethod === method.id }"
              @click="selectedMethod = method.id"
            >
              <img :src="method.icon" :alt="method.name">
              <span>{{ method.name }}</span>
            </div>
          </div>
        </div>
        <div class="payment-action">
          <a-button type="primary" block @click="handlePayment" :loading="paying">
            确认支付
          </a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import {
  PlayCircleOutlined,
  CrownOutlined,
  ThunderboltOutlined,
  GiftOutlined,
  CheckOutlined
} from '@ant-design/icons-vue'

// VIP 特权
const privileges = [
  {
    icon: PlayCircleOutlined,
    title: '专属视频',
    description: '海量VIP专属视频内容'
  },
  {
    icon: CrownOutlined,
    title: '尊贵标识',
    description: 'VIP专属标识彰显身份'
  },
  {
    icon: ThunderboltOutlined,
    title: '极速播放',
    description: '视频无广告极速播放'
  },
  {
    icon: GiftOutlined,
    title: '会员福利',
    description: '专属活动��先参与'
  }
]

// VIP 套餐
const plans = [
  {
    id: 1,
    name: '月度会员',
    price: 30,
    period: '月',
    features: [
      '无限观看VIP视频',
      '1080P高清画质',
      '会员专属标识',
      '无广告观看'
    ]
  },
  {
    id: 2,
    name: '季度会员',
    price: 88,
    period: '季',
    features: [
      '无限观看VIP视频',
      '1080P高清画质',
      '会员专属标识',
      '无广告观看',
      '每月福利礼包'
    ]
  },
  {
    id: 3,
    name: '年度会员',
    price: 298,
    period: '年',
    features: [
      '无限观看VIP视频',
      '4K超清画质',
      '会员专属标识',
      '无广告观看',
      '每月福利礼包',
      '生日特权'
    ]
  }
]

// 支付方式
const paymentMethods = [
  {
    id: 1,
    name: '支付宝',
    icon: '/path/to/alipay.png'
  },
  {
    id: 2,
    name: '微信支付',
    icon: '/path/to/wechat.png'
  }
]

const selectedPlan = ref(null)
const paymentVisible = ref(false)
const selectedMethod = ref(1)
const paying = ref(false)
const currentPlan = ref(null)

const handleBuy = (plan) => {
  currentPlan.value = plan
  paymentVisible.value = true
}

const handlePaymentCancel = () => {
  paymentVisible.value = false
  currentPlan.value = null
  selectedMethod.value = 1
}

const handlePayment = async () => {
  if (!selectedMethod.value) {
    message.warning('请选择支付方式')
    return
  }

  try {
    paying.value = true
    // TODO: 调用支付接口
    await new Promise(resolve => setTimeout(resolve, 1500))
    message.success('支付成功')
    paymentVisible.value = false
  } catch (error) {
    message.error('支付失败')
  } finally {
    paying.value = false
  }
}
</script>

<style lang="less" scoped>
.vip-page {
  padding: 24px;

  .vip-intro {
    margin-bottom: 24px;

    h2 {
      margin-bottom: 24px;
      text-align: center;
      font-size: 24px;
      font-weight: 500;
    }

    .privilege-item {
      text-align: center;
      padding: 24px;

      .privilege-icon {
        font-size: 48px;
        color: #1890ff;
        margin-bottom: 16px;
      }

      h3 {
        margin-bottom: 8px;
        font-size: 18px;
        font-weight: 500;
      }

      p {
        color: rgba(0, 0, 0, 0.45);
      }
    }
  }

  .vip-plans {
    h2 {
      margin-bottom: 24px;
      text-align: center;
      font-size: 24px;
      font-weight: 500;
    }

    .plan-card {
      border: 1px solid #f0f0f0;
      border-radius: 8px;
      padding: 24px;
      transition: all 0.3s;
      cursor: pointer;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
      }

      &.active {
        border-color: #1890ff;
        box-shadow: 0 2px 8px rgba(24, 144, 255, 0.15);
      }

      .plan-header {
        text-align: center;
        margin-bottom: 24px;

        h3 {
          font-size: 20px;
          font-weight: 500;
          margin-bottom: 16px;
        }

        .plan-price {
          .currency {
            font-size: 20px;
            vertical-align: super;
          }

          .amount {
            font-size: 36px;
            font-weight: 500;
            margin: 0 4px;
          }

          .period {
            color: rgba(0, 0, 0, 0.45);
          }
        }
      }

      .plan-content {
        margin-bottom: 24px;

        ul {
          list-style: none;
          padding: 0;
          margin: 0;

          li {
            margin-bottom: 12px;
            color: rgba(0, 0, 0, 0.65);

            .anticon {
              color: #52c41a;
              margin-right: 8px;
            }
          }
        }
      }

      .active-btn {
        background: #1890ff;
        border-color: #1890ff;
      }
    }
  }
}

.payment-content {
  .payment-info {
    margin-bottom: 24px;
    padding: 16px;
    background: #f5f5f5;
    border-radius: 4px;

    p {
      margin: 8px 0;

      .price {
        font-size: 20px;
        color: #f5222d;
        font-weight: 500;
      }
    }
  }

  .payment-methods {
    margin-bottom: 24px;

    h3 {
      margin-bottom: 16px;
    }

    .method-list {
      display: flex;
      gap: 16px;

      .method-item {
        flex: 1;
        border: 1px solid #f0f0f0;
        border-radius: 4px;
        padding: 16px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
          border-color: #1890ff;
        }

        &.active {
          border-color: #1890ff;
          background: #e6f7ff;
        }

        img {
          width: 32px;
          height: 32px;
          margin-bottom: 8px;
        }

        span {
          display: block;
          color: rgba(0, 0, 0, 0.65);
        }
      }
    }
  }
}
</style> 