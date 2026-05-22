<template>
  <div class="permission-manage">
    <!-- 操作栏 -->
    <div class="table-operations">
      <a-row justify="space-between" align="middle">
        <a-col>
          <a-button type="primary" @click="showCreateModal">
            <template #icon><plus-outlined /></template>
            新建角色
          </a-button>
        </a-col>
      </a-row>
    </div>

    <!-- 角色列表 -->
    <a-card :bordered="false">
      <a-table
        :columns="columns"
        :data-source="roleList"
        :loading="loading"
      >
        <!-- 权限列 -->
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'permissions'">
            <a-tag v-for="perm in record.permissions" :key="perm" color="blue">
              {{ getPermissionName(perm) }}
            </a-tag>
          </template>

          <!-- 操作列 -->
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="showEditModal(record)">编辑</a>
              <a-divider type="vertical" />
              <a-popconfirm
                title="确定要删除此角色吗？"
                @confirm="handleDelete(record)"
              >
                <a class="danger">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 角色表单模态框 -->
    <a-modal
      :title="modalMode === 'create' ? '新建角色' : '编辑角色'"
      :visible="modalVisible"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
      :confirmLoading="modalLoading"
      width="600px"
    >
      <a-form
        ref="formRef"
        :model="formState"
        :rules="rules"
        :label-col="{ span: 4 }"
        :wrapper-col="{ span: 18 }"
      >
        <a-form-item label="角色名称" name="name">
          <a-input v-model:value="formState.name" placeholder="请输入角色名称" />
        </a-form-item>

        <a-form-item label="角色编码" name="code">
          <a-input v-model:value="formState.code" placeholder="请输入角色编码" />
        </a-form-item>

        <a-form-item label="角色描述" name="description">
          <a-textarea
            v-model:value="formState.description"
            placeholder="请输入角色描述"
            :rows="4"
          />
        </a-form-item>

        <a-form-item label="权限配置" name="permissions">
          <a-tree-select
            v-model:value="formState.permissions"
            :tree-data="permissionTree"
            placeholder="请选择权限"
            :tree-checkable="true"
            :show-checked-strategy="SHOW_PARENT"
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
import { PlusOutlined } from '@ant-design/icons-vue'
import { TreeSelect } from 'ant-design-vue'
import { 
  getRoleList,
  createRole,
  updateRole,
  deleteRole
} from '@/api/permission'

const SHOW_PARENT = TreeSelect.SHOW_PARENT

// 表格列定义
const columns = [
  {
    title: '角色名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '角色编码',
    dataIndex: 'code',
    key: 'code',
  },
  {
    title: '描述',
    dataIndex: 'description',
    key: 'description',
  },
  {
    title: '权限',
    dataIndex: 'permissions',
    key: 'permissions',
  },
  {
    title: '操作',
    key: 'action',
    width: 150,
  }
]

// 权限树形数据
const permissionTree = [
  {
    title: '视频管理',
    value: 'video',
    key: 'video',
    children: [
      {
        title: '视频列表',
        value: 'video:list',
        key: 'video:list',
      },
      {
        title: '视频审核',
        value: 'video:audit',
        key: 'video:audit',
      },
      {
        title: '分类管理',
        value: 'video:category',
        key: 'video:category',
      }
    ]
  },
  {
    title: '用户管理',
    value: 'user',
    key: 'user',
    children: [
      {
        title: '用户列表',
        value: 'user:list',
        key: 'user:list',
      },
      {
        title: '角色管理',
        value: 'user:role',
        key: 'user:role',
      }
    ]
  },
  {
    title: '系统管理',
    value: 'system',
    key: 'system',
    children: [
      {
        title: '系统设置',
        value: 'system:setting',
        key: 'system:setting',
      }
    ]
  }
]

// 权限名称映射
const permissionMap = {
  'video:list': '视频列表',
  'video:audit': '视频审核',
  'video:category': '分类管理',
  'user:list': '用户列表',
  'user:role': '角色管理',
  'system:setting': '系统设置'
}

const getPermissionName = (code) => {
  return permissionMap[code] || code
}

// 状态定义
const loading = ref(false)
const roleList = ref([])
const modalVisible = ref(false)
const modalLoading = ref(false)
const modalMode = ref('create')
const formRef = ref()

const formState = reactive({
  name: '',
  code: '',
  description: '',
  permissions: []
})

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入角色名称' },
    { max: 20, message: '名称最多20个字符' }
  ],
  code: [
    { required: true, message: '请输入角色编码' },
    { max: 20, message: '编码最多20个字符' }
  ],
  description: [
    { required: true, message: '请输入角色描述' },
    { max: 100, message: '描述最多100个字符' }
  ],
  permissions: [
    { required: true, type: 'array', message: '请选择权限' }
  ]
}

// 获取角色列表
const fetchRoleList = async () => {
  try {
    loading.value = true
    const res = await getRoleList()
    roleList.value = res.data
  } catch (error) {
    message.error('获取角色列表失败')
  } finally {
    loading.value = false
  }
}

// 显示创建模态框
const showCreateModal = () => {
  modalMode.value = 'create'
  formState.name = ''
  formState.code = ''
  formState.description = ''
  formState.permissions = []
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
      await createRole(formState)
      message.success('创建成功')
    } else {
      await updateRole(formState.id, formState)
      message.success('更新成功')
    }
    
    modalVisible.value = false
    fetchRoleList()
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

// 删除角色
const handleDelete = async (record) => {
  try {
    await deleteRole(record.id)
    message.success('删除成功')
    fetchRoleList()
  } catch (error) {
    message.error('删除失败')
  }
}

// 初始化
onMounted(() => {
  fetchRoleList()
})
</script>

<style lang="less" scoped>
.permission-manage {
  padding: 24px;
  
  .table-operations {
    margin-bottom: 16px;
  }
  
  .danger {
    color: #ff4d4f;
  }
}
</style> 