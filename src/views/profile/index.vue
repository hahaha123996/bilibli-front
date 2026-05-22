<template>
  <div class="profile">
    <a-row :gutter="24">
      <!-- 左侧个人信息卡片 -->
      <a-col :span="8">
        <a-card :bordered="false">
          <div class="user-info">
            <div class="avatar-wrapper">
              <a-avatar :size="104" :src="userInfo.avatar" />
              <div class="upload-mask" @click="handleAvatarClick">
                <upload-outlined />
                <div>更换头像</div>
              </div>
            </div>
            <h2 class="username">{{ userInfo.username }}</h2>
            <div class="role-tags">
              <a-tag v-for="role in userInfo.roles" :key="role.id" color="blue">
                {{ role.name }}
              </a-tag>
            </div>
            <div class="user-meta">
              <div class="meta-item">
                <mail-outlined />
                <span>{{ userInfo.email }}</span>
              </div>
              <div class="meta-item">
                <phone-outlined />
                <span>{{ userInfo.phone }}</span>
              </div>
              <div class="meta-item">
                <clock-circle-outlined />
                <span>上次登录：{{ userInfo.lastLoginTime }}</span>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>

      <!-- 右侧信息编辑区 -->
      <a-col :span="16">
        <a-card :bordered="false">
          <template #title>
            <a-tabs v-model:activeKey="activeTab">
              <a-tab-pane key="basic" tab="基本信息" />
              <a-tab-pane key="security" tab="安全设置" />
            </a-tabs>
          </template>

          <!-- 基本信息表单 -->
          <div v-if="activeTab === 'basic'">
            <a-form
              ref="basicFormRef"
              :model="basicForm"
              :rules="basicRules"
              :label-col="{ span: 4 }"
              :wrapper-col="{ span: 16 }"
            >
              <a-form-item label="用户名" name="username">
                <a-input v-model:value="basicForm.username" />
              </a-form-item>
              
              <a-form-item label="邮箱" name="email">
                <a-input v-model:value="basicForm.email" />
              </a-form-item>
              
              <a-form-item label="手机号" name="phone">
                <a-input v-model:value="basicForm.phone" />
              </a-form-item>
              
              <a-form-item label="个人简介" name="bio">
                <a-textarea 
                  v-model:value="basicForm.bio" 
                  :rows="4"
                  placeholder="介绍一下自己吧"
                />
              </a-form-item>
              
              <a-form-item :wrapper-col="{ offset: 4 }">
                <a-button type="primary" @click="handleBasicSubmit">
                  保存修改
                </a-button>
              </a-form-item>
            </a-form>
          </div>

          <!-- 安全设置表单 -->
          <div v-else>
            <a-form
              ref="securityFormRef"
              :model="securityForm"
              :rules="securityRules"
              :label-col="{ span: 4 }"
              :wrapper-col="{ span: 16 }"
            >
              <a-form-item label="原密码" name="oldPassword">
                <a-input-password v-model:value="securityForm.oldPassword" />
              </a-form-item>
              
              <a-form-item label="新密码" name="newPassword">
                <a-input-password v-model:value="securityForm.newPassword" />
              </a-form-item>
              
              <a-form-item label="确认密码" name="confirmPassword">
                <a-input-password v-model:value="securityForm.confirmPassword" />
              </a-form-item>
              
              <a-form-item :wrapper-col="{ offset: 4 }">
                <a-button type="primary" @click="handleSecuritySubmit">
                  修改密码
                </a-button>
              </a-form-item>
            </a-form>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 头像上传模态框 -->
    <a-modal
      v-model:visible="uploadVisible"
      title="更换头像"
      :footer="null"
      @cancel="handleUploadCancel"
    >
      <a-upload
        name="avatar"
        list-type="picture-card"
        class="avatar-uploader"
        :show-upload-list="false"
        :before-upload="beforeUpload"
        :customRequest="handleAvatarUpload"
      >
        <img v-if="previewUrl" :src="previewUrl" alt="avatar" />
        <div v-else>
          <plus-outlined />
          <div style="margin-top: 8px">上传</div>
        </div>
      </a-upload>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { useUserStore } from '@/store/modules/user'
import {
  UploadOutlined,
  MailOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  PlusOutlined
} from '@ant-design/icons-vue'

const userStore = useUserStore()
const userInfo = ref({})
const activeTab = ref('basic')

// 基本信息表单
const basicFormRef = ref()
const basicForm = reactive({
  username: '',
  email: '',
  phone: '',
  bio: ''
})

const basicRules = {
  username: [
    { required: true, message: '请输入用户名' },
    { min: 4, message: '用户名至少4个字符' }
  ],
  email: [
    { required: true, message: '请输入邮箱' },
    { type: 'email', message: '请输入正确的邮箱格式' }
  ],
  phone: [
    { required: true, message: '请输入手机号' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
  ]
}

// 安全设置表单
const securityFormRef = ref()
const securityForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const securityRules = {
  oldPassword: [
    { required: true, message: '请输入原密码' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码' },
    { min: 6, message: '密码至少6个字符' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码' },
    {
      validator: (_, value) => {
        if (value && value !== securityForm.newPassword) {
          return Promise.reject('两次输入的密���不一致')
        }
        return Promise.resolve()
      }
    }
  ]
}

// 头像上传相关
const uploadVisible = ref(false)
const previewUrl = ref('')

const beforeUpload = (file) => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
  if (!isJpgOrPng) {
    message.error('只能上传 JPG/PNG 格式的图片！')
    return false
  }
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isLt2M) {
    message.error('图片必须小于 2MB！')
    return false
  }
  return true
}

const handleAvatarClick = () => {
  uploadVisible.value = true
}

const handleAvatarUpload = async ({ file }) => {
  try {
    const formData = new FormData()
    formData.append('avatar', file)
    // 调用上传接口
    const res = await userStore.updateAvatar(formData)
    message.success('头像更新成功')
    userInfo.value.avatar = res.data.url
    uploadVisible.value = false
  } catch (error) {
    message.error('上传失败')
  }
}

const handleUploadCancel = () => {
  uploadVisible.value = false
  previewUrl.value = ''
}

// 表单提交处理
const handleBasicSubmit = async () => {
  try {
    await basicFormRef.value.validate()
    await userStore.updateUserInfo(basicForm)
    message.success('保存成功')
    await fetchUserInfo()
  } catch (error) {
    message.error(error.message || '保存失败')
  }
}

const handleSecuritySubmit = async () => {
  try {
    await securityFormRef.value.validate()
    await userStore.updatePassword(securityForm)
    message.success('密码修改成功')
    securityFormRef.value.resetFields()
  } catch (error) {
    message.error(error.message || '修改失败')
  }
}

// 获取用户信息
const fetchUserInfo = async () => {
  const { user } = await userStore.getUserInfo()
  userInfo.value = user
  Object.assign(basicForm, {
    username: user.username,
    email: user.email,
    phone: user.phone,
    bio: user.bio
  })
}

onMounted(() => {
  fetchUserInfo()
})
</script>

<style lang="less" scoped>
.profile {
  padding: 24px;

  .user-info {
    text-align: center;
    padding: 24px 0;

    .avatar-wrapper {
      position: relative;
      width: 104px;
      height: 104px;
      margin: 0 auto 20px;
      
      .upload-mask {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fff;
        background: rgba(0, 0, 0, 0.6);
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s;
        
        &:hover {
          opacity: 1;
        }
        
        .anticon {
          font-size: 20px;
          margin-bottom: 8px;
        }
      }
    }

    .username {
      margin: 0 0 12px;
      font-size: 20px;
      line-height: 28px;
      font-weight: 500;
      color: rgba(0, 0, 0, 0.85);
    }

    .role-tags {
      margin-bottom: 16px;
    }

    .user-meta {
      text-align: left;
      color: rgba(0, 0, 0, 0.45);
      
      .meta-item {
        margin-bottom: 8px;
        
        .anticon {
          margin-right: 8px;
        }
      }
    }
  }
}

.avatar-uploader {
  :deep(.ant-upload) {
    width: 200px;
    height: 200px;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style> 