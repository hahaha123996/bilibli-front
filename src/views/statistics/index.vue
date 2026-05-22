<template>
  <div class="statistics">
    <!-- 顶部统计卡片 -->
    <a-row :gutter="24">
      <a-col :span="6" v-for="stat in statistics" :key="stat.title">
        <a-card class="stat-card" :loading="loading">
          <a-statistic
            :title="stat.title"
            :value="stat.value"
            :value-style="{ color: stat.color }"
            :prefix="h(stat.icon)"
            :suffix="stat.suffix"
          >
            <template #suffix>
              <span :class="['stat-trend', stat.trend]" v-if="stat.percent">
                <component :is="stat.trend === 'up' ? ArrowUpOutlined : ArrowDownOutlined" />
                {{ stat.percent }}%
              </span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <!-- 图表区域 -->
    <a-row :gutter="24" style="margin-top: 24px">
      <!-- 趋势图 -->
      <a-col :span="16">
        <a-card title="数据趋势" :bordered="false">
          <a-space style="margin-bottom: 20px">
            <a-radio-group v-model:value="timeRange" button-style="solid">
              <a-radio-button value="week">本周</a-radio-button>
              <a-radio-button value="month">本月</a-radio-button>
              <a-radio-button value="year">全年</a-radio-button>
            </a-radio-group>
            <a-select
              v-model:value="chartType"
              style="width: 120px"
              @change="handleChartTypeChange"
            >
              <a-select-option value="views">播放量</a-select-option>
              <a-select-option value="likes">点赞数</a-select-option>
              <a-select-option value="comments">评论数</a-select-option>
            </a-select>
          </a-space>
          <div ref="trendChartRef" style="height: 400px"></div>
        </a-card>
      </a-col>

      <!-- 分布图 -->
      <a-col :span="8">
        <a-card title="分类分布" :bordered="false">
          <div ref="pieChartRef" style="height: 400px"></div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 排行榜 -->
    <a-row :gutter="24" style="margin-top: 24px">
      <a-col :span="12">
        <a-card title="热门视频排行" :bordered="false">
          <a-list
            :loading="loading"
            :data-source="topVideos"
            size="large"
          >
            <template #renderItem="{ item, index }">
              <a-list-item>
                <a-list-item-meta>
                  <template #avatar>
                    <div class="rank-number" :class="{ top3: index < 3 }">{{ index + 1 }}</div>
                  </template>
                  <template #title>
                    <a href="javascript:;">{{ item.title }}</a>
                  </template>
                  <template #description>
                    <div class="video-stats">
                      <span><play-circle-outlined /> {{ item.views }}</span>
                      <span><like-outlined /> {{ item.likes }}</span>
                      <span><message-outlined /> {{ item.comments }}</span>
                    </div>
                  </template>
                </a-list-item-meta>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>

      <a-col :span="12">
        <a-card title="活跃用户排行" :bordered="false">
          <a-list
            :loading="loading"
            :data-source="topUsers"
            size="large"
          >
            <template #renderItem="{ item, index }">
              <a-list-item>
                <a-list-item-meta>
                  <template #avatar>
                    <div class="rank-number" :class="{ top3: index < 3 }">{{ index + 1 }}</div>
                  </template>
                  <template #title>{{ item.username }}</template>
                  <template #description>
                    <div class="user-stats">
                      <span>视频数: {{ item.videoCount }}</span>
                      <span>总播放: {{ item.totalViews }}</span>
                      <span>粉丝数: {{ item.followers }}</span>
                    </div>
                  </template>
                </a-list-item-meta>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, onMounted, h, nextTick, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'
import {
  VideoCameraOutlined,
  PlayCircleOutlined,
  UserOutlined,
  LikeOutlined,
  MessageOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  FundOutlined
} from '@ant-design/icons-vue'

// 统计数据
const statistics = [
  {
    title: '总视频数',
    value: 12893,
    icon: VideoCameraOutlined,
    color: '#3f8600',
    trend: 'up',
    percent: 12
  },
  {
    title: '总播放量',
    value: 2345678,
    icon: PlayCircleOutlined,
    color: '#cf1322',
    trend: 'down',
    percent: 5
  },
  {
    title: '活跃用户',
    value: 8846,
    icon: UserOutlined,
    color: '#1890ff',
    trend: 'up',
    percent: 8
  },
  {
    title: '转化率',
    value: 33.6,
    icon: FundOutlined,
    color: '#722ed1',
    suffix: '%',
    trend: 'up',
    percent: 2
  }
]

// 热门视频排行
const topVideos = [
  {
    title: '2024年最新Vue3教程',
    views: 12890,
    likes: 2341,
    comments: 521
  },
  {
    title: 'React18实战项目开发',
    views: 8976,
    likes: 1234,
    comments: 321
  },
  {
    title: '游戏实况：塞尔达传说',
    views: 23456,
    likes: 5432,
    comments: 876
  },
  // ... 更多数据
]

// 活跃用户排行
const topUsers = [
  {
    username: '张三',
    videoCount: 156,
    totalViews: 234567,
    followers: 12345
  },
  {
    username: '李四',
    videoCount: 89,
    totalViews: 123456,
    followers: 8765
  },
  {
    username: '王五',
    videoCount: 67,
    totalViews: 98765,
    followers: 5432
  },
  // ... 更多数据
]

const loading = ref(false)
const timeRange = ref('week')
const chartType = ref('views')
const trendChartRef = ref(null)
const pieChartRef = ref(null)

// 图表实例引用
let trendChart = null
let pieChart = null

// 初始化趋势图
const initTrendChart = () => {
  if (trendChartRef.value) {
    trendChart = echarts.init(trendChartRef.value)
    trendChart.setOption({
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['播放量', '点赞数', '评论数']
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '播放量',
          type: 'line',
          smooth: true,
          data: [820, 932, 901, 934, 1290, 1330, 1520]
        },
        {
          name: '点赞数',
          type: 'line',
          smooth: true,
          data: [320, 332, 301, 334, 390, 330, 320]
        },
        {
          name: '评论数',
          type: 'line',
          smooth: true,
          data: [150, 232, 201, 154, 190, 330, 410]
        }
      ]
    })
  }
}

// 初始化饼图
const initPieChart = () => {
  if (pieChartRef.value) {
    pieChart = echarts.init(pieChartRef.value)
    pieChart.setOption({
      tooltip: {
        trigger: 'item'
      },
      legend: {
        orient: 'vertical',
        left: 'left'
      },
      series: [
        {
          name: '视频分类',
          type: 'pie',
          radius: '50%',
          data: [
            { value: 1048, name: '教育' },
            { value: 735, name: '娱乐' },
            { value: 580, name: '科技' },
            { value: 484, name: '生活' },
            { value: 300, name: '其他' }
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }
      ]
    })
  }
}

// 监听窗口大小变化
const handleResize = () => {
  if (trendChart) {
    trendChart.resize()
  }
  if (pieChart) {
    pieChart.resize()
  }
}

// 图表类型切换
const handleChartTypeChange = (value) => {
  // 根据选择的类型更新图表数据
  console.log('切换图表类型:', value)
}

// 组件挂载时初始化图表
onMounted(() => {
  nextTick(() => {
    initTrendChart()
    initPieChart()
    window.addEventListener('resize', handleResize)
  })
})

// 组件卸载时清理
onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (trendChart) {
    trendChart.dispose()
    trendChart = null
  }
  if (pieChart) {
    pieChart.dispose()
    pieChart = null
  }
})
</script>

<style lang="less" scoped>
.statistics {
  padding: 24px;

  .stat-card {
    :deep(.ant-statistic-title) {
      margin-bottom: 16px;
      color: rgba(0, 0, 0, 0.45);
    }
    
    :deep(.ant-statistic-content) {
      font-size: 24px;
    }
  }

  .stat-trend {
    font-size: 14px;
    margin-left: 8px;
    
    &.up {
      color: #3f8600;
    }
    
    &.down {
      color: #cf1322;
    }
  }

  .rank-number {
    width: 24px;
    height: 24px;
    line-height: 24px;
    text-align: center;
    background: #f0f0f0;
    border-radius: 12px;
    font-weight: bold;
    
    &.top3 {
      color: #fff;
      background: #faad14;
    }
  }

  .video-stats,
  .user-stats {
    span {
      margin-right: 16px;
      
      .anticon {
        margin-right: 4px;
      }
    }
  }
}
</style> 