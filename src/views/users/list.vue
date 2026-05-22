<template>
  <div class="user-list">
    <div class="table-operations">
      <a-space>
        <a-button type="primary" @click="showCreateModal">
          <plus-outlined /> 新建用户
        </a-button>
        <a-input-search
          v-model:value="searchText"
          placeholder="搜索用户"
          style="width: 200px"
          @search="onSearch"
        />
      </a-space>
    </div>

    <a-table
      :columns="columns"
      :data-source="userList"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="record.status ? 'green' : 'red'">
            {{ record.status ? '启用' : '禁用' }}
          </a-tag>
        </template>
        
        <template v-if="column.key === 'action'">
          <a-space>
            <a @click="showEditModal(record)">编辑</a>
            <a-divider type="vertical" />
            <a-popconfirm
              title="确定要删除此用户吗？"
              @confirm="handleDelete(record)"
            >
              <a class="danger">删除</a>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>

    <!-- 用户表单模态框 -->
    <a-modal
      :title="modalTitle"
      :visible="modalVisible"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
      :confirmLoading="modalLoading"
    >
      <a-form
        ref="formRef"
        :model="formState"
        :rules="rules"
        :label-col="{ span: 6 }"
        :wrapper-col="{ span: 16 }"
      >
        <a-form-item label="用户名" name="username">
          <a-input v-model:value="formState.username" />
        </a-form-item>
        
        <a-form-item 
          label="密码" 
          name="password"
          v-if="modalMode === 'create'"
        >
          <a-input-password v-model:value="formState.password" />
        </a-form-item>
        
        <a-form-item label="角色" name="roleIds">
          <a-select
            v-model:value="formState.roleIds"
            mode="multiple"
            placeholder="请选择角色"
          >
            <a-select-option 
              v-for="role in roleList"
              :key="role.id"
              :value="role.id"
            >
              {{ role.name }}
            </a-select-option>
          </a-select>
        </a-form-item>
        
        <a-form-item label="状态" name="status">
          <a-switch v-model:checked="formState.status" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { message } from 'ant-design-vue'
import { 
  getUserList, 
  createUser, 
  updateUser, 
  deleteUser,
  getRoleList 
} from '@/api/user-management'
import { PlusOutlined } from '@ant-design/icons-vue'

// 表格列定义
const columns = [
  {
    title: '用户名',
    dataIndex: 'username',
    key: 'username',
  },
  {
    title: '角色',
    dataIndex: 'roles',
    key: 'roles',
    customRender: ({ text }) => text.map(role => role.name).join(', ')
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime',
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
  },
  {
    title: '操作',
    key: 'action',
  },
]

// 状态定义
const loading = ref(false)
const userList = ref([])
const roleList = ref([])
const searchText = ref('')
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
})

// 模态框相关
const modalVisible = ref(false)
const modalLoading = ref(false)
const modalMode = ref('create') // 'create' 或 'edit'
const modalTitle = computed(() => modalMode.value === 'create' ? '新建用户' : '编辑用户')
const formRef = ref()
const formState = reactive({
  username: '',
  password: '',
  roleIds: [],
  status: true,
})

// 表单验证规则
const rules = {
  username: [
    { required: true, message: '请输入用户名' },
    { min: 4, message: '用户名至少4个字符' }
  ],
  password: [
    { required: true, message: '请输入密码' },
    { min: 6, message: '密码至少6个字符' }
  ],
  roleIds: [
    { required: true, message: '请选择角色', type: 'array' }
  ],
}

// 获取用户列表
const fetchUserList = async () => {
  try {
    loading.value = true
    const { current, pageSize } = pagination
    const res = await getUserList({ 
      page: current, 
      pageSize,
      keyword: searchText.value 
    })
    userList.value = res.data.list
    pagination.total = res.data.total
  } catch (error) {
    message.error('获取用户列表失败')
  } finally {
    loading.value = false
  }
}

// 获取角色列表
const fetchRoleList = async () => {
  try {
    const res = await getRoleList()
    roleList.value = res.data
  } catch (error) {
    message.error('获取角色列表失败')
  }
}

// 表格变化处理
const handleTableChange = (pag) => {
  pagination.current = pag.current
  pagination.pageSize = pag.pageSize
  fetchUserList()
}

// 搜索处理
const onSearch = () => {
  pagination.current = 1
  fetchUserList()
}

// 显示创建模态框
const showCreateModal = () => {
  modalMode.value = 'create'
  formState.username = ''
  formState.password = ''
  formState.roleIds = []
  formState.status = true
  modalVisible.value = true
}

// 显示编辑模态框
const showEditModal = (record) => {
  modalMode.value = 'edit'
  formState.username = record.username
  formState.roleIds = record.roles.map(role => role.id)
  formState.status = record.status
  formState.id = record.id
  modalVisible.value = true
}

// 模态框确认
const handleModalOk = async () => {
  try {
    await formRef.value.validate()
    modalLoading.value = true
    
    if (modalMode.value === 'create') {
      await createUser(formState)
      message.success('创建成功')
    } else {
      await updateUser(formState.id, formState)
      message.success('更新成功')
    }
    
    modalVisible.value = false
    fetchUserList()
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

// 删除用户
const handleDelete = async (record) => {
  try {
    await deleteUser(record.id)
    message.success('删除成功')
    fetchUserList()
  } catch (error) {
    message.error('删除失败')
  }
}

// 初始化
onMounted(() => {
  fetchUserList()
  fetchRoleList()
})
</script>

<style lang="less" scoped>
.user-list {
  padding: 24px;
  
  .table-operations {
    margin-bottom: 16px;
  }
  
  .danger {
    color: #ff4d4f;
  }
}
</style> 