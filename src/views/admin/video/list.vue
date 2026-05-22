<template>
  <div class="video-list">
    <div class="table-operations">
      <a-space>
        <a-input-search
          v-model:value="searchQuery"
          placeholder="搜索视频"
          @search="handleSearch"
        />
        <a-select
          v-model:value="categoryId"
          style="width: 200px"
          placeholder="选择分类"
          @change="handleCategoryChange"
        >
          <a-select-option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </a-select-option>
        </a-select>
      </a-space>
    </div>

    <a-table
      :columns="columns"
      :data-source="videoList"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'cover'">
          <img :src="record.coverUrl" :alt="record.title" style="width: 100px" />
        </template>
        
        <template v-if="column.key === 'status'">
          <a-tag :color="getStatusColor(record.status)">
            {{ getStatusText(record.status) }}
          </a-tag>
        </template>

        <template v-if="column.key === 'action'">
          <a-space>
            <a-button type="link" @click="handleEdit(record)">编辑</a-button>
            <a-popconfirm
              title="确定要删除这个视频吗？"
              @confirm="handleDelete(record)"
            >
              <a-button type="link" danger>删除</a-button>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:visible="editModalVisible"
      title="编辑视频信息"
      @ok="handleEditSubmit"
    >
      <a-form :model="editForm" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
        <a-form-item label="标题">
          <a-input v-model:value="editForm.title" />
        </a-form-item>
        <a-form-item label="分类">
          <a-select v-model:value="editForm.categoryId">
            <a-select-option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="描述">
          <a-textarea v-model:value="editForm.description" :rows="4" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import { getVideoList, getCategories, updateVideo, deleteVideo } from '@/api/admin/video'

export default {
  name: 'AdminVideoList',
  setup() {
    const searchQuery = ref('')
    const categoryId = ref(undefined)
    const loading = ref(false)
    const videoList = ref([])
    const categories = ref([])
    const editModalVisible = ref(false)
    const editForm = reactive({
      id: null,
      title: '',
      categoryId: undefined,
      description: ''
    })

    const columns = [
      {
        title: '封面',
        key: 'cover',
        width: 120
      },
      {
        title: '标题',
        dataIndex: 'title',
        key: 'title'
      },
      {
        title: '分类',
        dataIndex: 'categoryName',
        key: 'category'
      },
      {
        title: '上传时间',
        dataIndex: 'uploadTime',
        key: 'uploadTime'
      },
      {
        title: '状态',
        key: 'status'
      },
      {
        title: '操作',
        key: 'action',
        width: 150
      }
    ]

    const pagination = reactive({
      current: 1,
      pageSize: 10,
      total: 0
    })

    // 获取视频列表
    const fetchVideoList = async () => {
      loading.value = true
      try {
        const params = {
          page: pagination.current,
          pageSize: pagination.pageSize,
          keyword: searchQuery.value,
          categoryId: categoryId.value
        }
        const { data } = await getVideoList(params)
        videoList.value = data.list
        pagination.total = data.total
      } catch (error) {
        message.error('获取视频列表失败')
      } finally {
        loading.value = false
      }
    }

    // 获取分类列表
    const fetchCategories = async () => {
      try {
        const { data } = await getCategories()
        categories.value = data
      } catch (error) {
        message.error('获取分类列表失败')
      }
    }

    // 处理搜索
    const handleSearch = () => {
      pagination.current = 1
      fetchVideoList()
    }

    // 处理分类变化
    const handleCategoryChange = () => {
      pagination.current = 1
      fetchVideoList()
    }

    // 处理表格变化
    const handleTableChange = (pag) => {
      pagination.current = pag.current
      pagination.pageSize = pag.pageSize
      fetchVideoList()
    }

    // 处理编辑
    const handleEdit = (record) => {
      Object.assign(editForm, record)
      editModalVisible.value = true
    }

    // 处理编辑提交
    const handleEditSubmit = async () => {
      try {
        await updateVideo(editForm.id, editForm)
        message.success('更新成功')
        editModalVisible.value = false
        fetchVideoList()
      } catch (error) {
        message.error('更新失败')
      }
    }

    // 处理删除
    const handleDelete = async (record) => {
      try {
        await deleteVideo(record.id)
        message.success('删除成功')
        fetchVideoList()
      } catch (error) {
        message.error('删除失败')
      }
    }

    // 获取状态颜色
    const getStatusColor = (status) => {
      const colors = {
        pending: 'orange',
        approved: 'green',
        rejected: 'red'
      }
      return colors[status] || 'default'
    }

    // 获取状态文本
    const getStatusText = (status) => {
      const texts = {
        pending: '待审核',
        approved: '已通过',
        rejected: '已拒绝'
      }
      return texts[status] || '未知'
    }

    // 初始化
    fetchCategories()
    fetchVideoList()

    return {
      searchQuery,
      categoryId,
      loading,
      videoList,
      categories,
      columns,
      pagination,
      editModalVisible,
      editForm,
      handleSearch,
      handleCategoryChange,
      handleTableChange,
      handleEdit,
      handleEditSubmit,
      handleDelete,
      getStatusColor,
      getStatusText
    }
  }
}
</script>

<style scoped>
.video-list {
  padding: 24px;
}

.table-operations {
  margin-bottom: 16px;
}
</style> 