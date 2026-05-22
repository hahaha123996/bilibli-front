<template>
  <div class="category-manage">
    <!-- 操作栏 -->
    <div class="table-operations">
      <a-row justify="space-between" align="middle">
        <a-col>
          <a-button type="primary" @click="showCreateModal">
            <template #icon><plus-outlined /></template>
            新建分类
          </a-button>
        </a-col>
        <a-col>
          <a-input-search
            v-model:value="searchKeyword"
            placeholder="搜索分类"
            style="width: 250px"
            @search="onSearch"
          />
        </a-col>
      </a-row>
    </div>

    <!-- 分类列表 -->
    <a-card :bordered="false">
      <a-table
        :columns="columns"
        :data-source="categoryList"
        :loading="loading"
        :pagination="false"
        @change="handleTableChange"
      >
        <!-- 视频数量 -->
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'videoCount'">
            <a-statistic
              :value="record.videoCount"
              :value-style="{ fontSize: '14px' }"
            />
          </template>

          <!-- 排序 -->
          <template v-if="column.key === 'sort'">
            <a-input-number
              v-model:value="record.sort"
              :min="1"
              size="small"
              @change="(value) => handleSortChange(record, value)"
            />
          </template>

          <!-- 操作 -->
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="showEditModal(record)">编辑</a>
              <a-divider type="vertical" />
              <a-popconfirm
                title="确定要删除此分类吗？"
                @confirm="handleDelete(record)"
              >
                <a class="danger">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 分类表单模态框 -->
    <a-modal
      :title="modalMode === 'create' ? '新建分类' : '编辑分类'"
      :visible="modalVisible"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
      :confirmLoading="modalLoading"
    >
      <a-form
        ref="formRef"
        :model="formState"
        :rules="rules"
        :label-col="{ span: 4 }"
        :wrapper-col="{ span: 18 }"
      >
        <a-form-item label="名称" name="name">
          <a-input v-model:value="formState.name" placeholder="请输入分类名称" />
        </a-form-item>

        <a-form-item label="描述" name="description">
          <a-textarea
            v-model:value="formState.description"
            placeholder="请输入分类描述"
            :rows="4"
          />
        </a-form-item>

        <a-form-item label="排序" name="sort">
          <a-input-number
            v-model:value="formState.sort"
            :min="1"
            style="width: 100%"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { 
  getCategoryList,
  createCategory,
  updateCategory,
  deleteCategory
} from '@/api/category'
import { PlusOutlined } from '@ant-design/icons-vue'

// 表格列定义
const columns = [
  {
    title: '分类名称',
    dataIndex: 'name',
    key: 'name',
    width: '20%'
  },
  {
    title: '描述',
    dataIndex: 'description',
    key: 'description',
    width: '30%'
  },
  {
    title: '视频数量',
    dataIndex: 'videoCount',
    key: 'videoCount',
    width: '15%'
  },
  {
    title: '排序',
    dataIndex: 'sort',
    key: 'sort',
    width: '15%'
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime',
    width: '15%'
  },
  {
    title: '操作',
    key: 'action',
    width: '15%'
  }
]

// 状态定义
const loading = ref(false)
const categoryList = ref([])
const searchKeyword = ref('')

// 模态框相关
const modalVisible = ref(false)
const modalLoading = ref(false)
const modalMode = ref('create')
const formRef = ref()
const formState = reactive({
  name: '',
  description: '',
  sort: 1
})

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入分类名称' },
    { max: 20, message: '名称最多20个字符' }
  ],
  description: [
    { required: true, message: '请输入分类描述' },
    { max: 100, message: '描述最多100个字符' }
  ],
  sort: [
    { required: true, message: '请输入排序值' }
  ]
}

// 获取分类列表
const fetchCategoryList = async () => {
  try {
    loading.value = true
    const res = await getCategoryList({ keyword: searchKeyword.value })
    categoryList.value = res.data
  } catch (error) {
    message.error('获取分类列表失败')
  } finally {
    loading.value = false
  }
}

// 搜索处理
const onSearch = () => {
  fetchCategoryList()
}

// 表格变化处理
const handleTableChange = () => {
  fetchCategoryList()
}

// 排序变化处理
const handleSortChange = async (record, value) => {
  try {
    await updateCategory(record.id, { sort: value })
    message.success('更新成功')
    fetchCategoryList()
  } catch (error) {
    message.error('更新失败')
  }
}

// 显示创建模态框
const showCreateModal = () => {
  modalMode.value = 'create'
  formState.name = ''
  formState.description = ''
  formState.sort = categoryList.value.length + 1
  modalVisible.value = true
}

// 显示编辑模态框
const showEditModal = (record) => {
  modalMode.value = 'edit'
  Object.assign(formState, record)
  modalVisible.value = true
}

// 模态框确认
const handleModalOk = async () => {
  try {
    await formRef.value.validate()
    modalLoading.value = true
    
    if (modalMode.value === 'create') {
      await createCategory(formState)
      message.success('创建成功')
    } else {
      await updateCategory(formState.id, formState)
      message.success('更新成功')
    }
    
    modalVisible.value = false
    fetchCategoryList()
  } catch (error) {
    message.error(error.message || '操作失败')
  } finally {
    modalLoading.value = false
  }
}

// 模态框取消
const handleModalCancel = () => {
  modalVisible.value = false
  formRef.value?.resetFields()
}

// 删除分类
const handleDelete = async (record) => {
  if (record.videoCount > 0) {
    message.warning('该分类下还有视频，不能删除')
    return
  }
  
  try {
    await deleteCategory(record.id)
    message.success('删除成功')
    fetchCategoryList()
  } catch (error) {
    message.error('删除失败')
  }
}

// 初始化
onMounted(() => {
  fetchCategoryList()
})
</script>

<style lang="less" scoped>
.category-manage {
  padding: 24px;
  
  .table-operations {
    margin-bottom: 16px;
  }
  
  .danger {
    color: #ff4d4f;
  }
}
</style> 