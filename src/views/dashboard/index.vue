<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <a-row :gutter="24">
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="总视频数"
            :value="112893"
            :value-style="{ color: '#3f8600' }"
          >
            <template #prefix>
              <video-camera-outlined />
            </template>
            <template #suffix>
              <span class="stat-trend up">
                <arrow-up-outlined /> 12%
              </span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="今日播放量"
            :value="45628"
            :value-style="{ color: '#cf1322' }"
          >
            <template #prefix>
              <play-circle-outlined />
            </template>
            <template #suffix>
              <span class="stat-trend down">
                <arrow-down-outlined /> 5%
              </span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="活跃用户"
            :value="8846"
            :value-style="{ color: '#1890ff' }"
          >
            <template #prefix>
              <user-outlined />
            </template>
            <template #suffix>
              <span class="stat-trend up">
                <arrow-up-outlined /> 8%
              </span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="转换率"
            :value="33.6"
            :precision="1"
            :value-style="{ color: '#722ed1' }"
            suffix="%"
          >
            <template #prefix>
              <fund-outlined />
            </template>
            <template #suffix>
              <span class="stat-trend up">
                <arrow-up-outlined /> 2%
              </span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <!-- 图表区域 -->
    <a-row :gutter="24" style="margin-top: 24px">
      <a-col :span="16">
        <a-card title="视频数据趋势" :bordered="false">
          <div ref="chartRef" style="height: 400px"></div>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="热门分类" :bordered="false">
          <div ref="pieRef" style="height: 400px"></div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 最新数据 -->
    <a-card title="最新上传" style="margin-top: 24px">
      <a-table
        :columns="columns"
        :data-source="latestVideos"
        :pagination="false"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'title'">
            <div class="video-title">
              <img :src="record.cover" class="video-cover" />
              <span>{{ record.title }}</span>
            </div>
          </template>
          <template v-if="column.key === 'status'">
            <a-tag :color="getStatusColor(record.status)">
              {{ getStatusText(record.status) }}
            </a-tag>
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import {
  VideoCameraOutlined,
  PlayCircleOutlined,
  UserOutlined,
  FundOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons-vue'

const chartRef = ref(null)
const pieRef = ref(null)

// 表格列定义
const columns = [
  {
    title: '视频标题',
    dataIndex: 'title',
    key: 'title',
    width: '40%'
  },
  {
    title: '上传者',
    dataIndex: 'uploader',
    key: 'uploader'
  },
  {
    title: '上传时间',
    dataIndex: 'uploadTime',
    key: 'uploadTime'
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status'
  }
]

// 模拟最新视频数据
const latestVideos = [
  {
    key: '1',
    title: '2024年最新Vue3教程',
    cover: 'https://via.placeholder.com/120x67',
    uploader: '张三',
    uploadTime: '2024-01-17 14:23',
    status: 'published'
  },
  {
    key: '2',
    title: 'React入门到精通',
    cover: 'https://via.placeholder.com/120x67',
    uploader: '李四',
    uploadTime: '2024-01-17 13:45',
    status: 'pending'
  },
  {
    key: '3',
    title: 'TypeScript实战教程',
    cover: 'https://via.placeholder.com/120x67',
    uploader: '王五',
    uploadTime: '2024-01-17 12:30',
    status: 'published'
  }
]

// 状态颜色映射
const getStatusColor = (status) => {
  const map = {
    published: 'green',
    pending: 'orange',
    rejected: 'red'
  }
  return map[status]
}

// 状态文本映射
const getStatusText = (status) => {
  const map = {
    published: '已发布',
    pending: '待审核',
    rejected: '已拒绝'
  }
  return map[status]
}

// 初始化图表
onMounted(() => {
  // 趋势图
  const chart = echarts.init(chartRef.value)
  chart.setOption({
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

  // 饼图
  const pie = echarts.init(pieRef.value)
  pie.setOption({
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

  // 监听窗口大小变化
  window.addEventListener('resize', () => {
    chart.resize()
    pie.resize()
  })
})
</script>

<style lang="less" scoped>
.dashboard {
  .stat-card {
    border-radius: 4px;
    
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

  .video-title {
    display: flex;
    align-items: center;
    
    .video-cover {
      width: 120px;
      height: 67px;
      margin-right: 12px;
      border-radius: 4px;
      object-fit: cover;
    }
  }
}
</style> 