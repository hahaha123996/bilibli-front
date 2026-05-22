<template>
  <div class="settings">
    <!-- 设置表单 -->
    <a-card :bordered="false">
      <a-tabs v-model:activeKey="activeTab">
        <!-- 基本设置 -->
        <a-tab-pane key="basic" tab="基本设置">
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
        </a-tab-pane>

        <!-- 安全设置 -->
        <a-tab-pane key="security" tab="安全设置">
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
        </a-tab-pane>

        <!-- 通知设置 -->
        <a-tab-pane key="notification" tab="通知设置">
          <div class="setting-section">
            <h3>通知类型</h3>
            <div class="notification-list">
              <div class="notification-item">
                <div class="notification-info">
                  <span class="notification-title">系统通知</span>
                  <span class="notification-desc">系统更新、维护等重要通知</span>
                </div>
                <a-switch v-model:checked="notificationSettings.system" />
              </div>
              <div class="notification-item">
                <div class="notification-info">
                  <span class="notification-title">视频动态</span>
                  <span class="notification-desc">关注的UP主发布新视频时提醒</span>
                </div>
                <a-switch v-model:checked="notificationSettings.video" />
              </div>
              <div class="notification-item">
                <div class="notification-info">
                  <span class="notification-title">评论通知</span>
                  <span class="notification-desc">收到新评论时提醒</span>
                </div>
                <a-switch v-model:checked="notificationSettings.comment" />
              </div>
              <div class="notification-item">
                <div class="notification-info">
                  <span class="notification-title">点赞通知</span>
                  <span class="notification-desc">视频收到点赞时提醒</span>
                </div>
                <a-switch v-model:checked="notificationSettings.like" />
              </div>
            </div>
          </div>

          <a-divider />

          <div class="setting-section">
            <h3>通知方式</h3>
            <div class="notification-methods">
              <a-checkbox-group v-model:value="notificationSettings.methods">
                <a-checkbox value="site">站内通知</a-checkbox>
                <a-checkbox value="email">邮件通知</a-checkbox>
                <a-checkbox value="sms">短信通知</a-checkbox>
              </a-checkbox-group>
            </div>
          </div>

          <div class="settings-footer">
            <a-button type="primary" @click="handleNotificationSubmit">
              保存设置
            </a-button>
          </div>
        </a-tab-pane>

        <!-- 隐私设置 -->
        <a-tab-pane key="privacy" tab="隐私设置">
          <div class="setting-section">
            <h3>个人信息可见性</h3>
            <div class="privacy-list">
              <div class="privacy-item">
                <div class="privacy-info">
                  <span class="privacy-title">个人主页</span>
                  <span class="privacy-desc">设置个人主页的访问权限</span>
                </div>
                <a-select v-model:value="privacySettings.profile" style="width: 120px">
                  <a-select-option value="public">所有人可见</a-select-option>
                  <a-select-option value="friends">仅关注者可见</a-select-option>
                  <a-select-option value="private">仅自己可见</a-select-option>
                </a-select>
              </div>
              <div class="privacy-item">
                <div class="privacy-info">
                  <span class="privacy-title">视频列表</span>
                  <span class="privacy-desc">设置上传视频的默认可见性</span>
                </div>
                <a-select v-model:value="privacySettings.videos" style="width: 120px">
                  <a-select-option value="public">公开</a-select-option>
                  <a-select-option value="unlisted">不公开</a-select-option>
                  <a-select-option value="private">私密</a-select-option>
                </a-select>
              </div>
            </div>
          </div>

          <div class="settings-footer">
            <a-button type="primary" @click="handlePrivacySubmit">
              保存设置
            </a-button>
          </div>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const activeTab = ref('basic')

// 基本设置表单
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
          return Promise.reject('两次输入的密码不一致')
        }
        return Promise.resolve()
      }
    }
  ]
}

// 通知设置
const notificationSettings = reactive({
  system: true,
  video: true,
  comment: true,
  like: true,
  methods: ['site', 'email']
})

// 隐私设置
const privacySettings = reactive({
  profile: 'public',
  videos: 'public'
})

// 基本设置提交
const handleBasicSubmit = async () => {
  try {
    await basicFormRef.value.validate()
    // TODO: 调用更新用户信息接口
    await userStore.updateUserInfo(basicForm)
    message.success('保存成功')
  } catch (error) {
    message.error(error.message || '保存失败')
  }
}

// 安全设置提交
const handleSecuritySubmit = async () => {
  try {
    await securityFormRef.value.validate()
    // TODO: 调用修改密码接口
    await userStore.updatePassword(securityForm)
    message.success('密码修改成功')
    securityFormRef.value.resetFields()
  } catch (error) {
    message.error(error.message || '修改失败')
  }
}

// 通知设置提交
const handleNotificationSubmit = async () => {
  try {
    // TODO: 调用更新通知设置接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    message.success('设置已保存')
  } catch (error) {
    message.error('保存失败')
  }
}

// 隐私设置提交
const handlePrivacySubmit = async () => {
  try {
    // TODO: 调用更新隐私设置接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    message.success('设置已保存')
  } catch (error) {
    message.error('保存失败')
  }
}

// 获取用户信息
const fetchUserInfo = async () => {
  const { user } = await userStore.getUserInfo()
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
.settings {
  padding: 24px;

  .setting-section {
    margin-bottom: 24px;

    h3 {
      margin-bottom: 16px;
      color: rgba(0, 0, 0, 0.85);
      font-weight: 500;
    }
  }

  .notification-list {
    .notification-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .notification-info {
        .notification-title {
          display: block;
          color: rgba(0, 0, 0, 0.85);
          margin-bottom: 4px;
        }

        .notification-desc {
          color: rgba(0, 0, 0, 0.45);
          font-size: 12px;
        }
      }
    }
  }

  .notification-methods {
    :deep(.ant-checkbox-group) {
      display: flex;
      gap: 16px;
    }
  }

  .privacy-list {
    .privacy-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .privacy-info {
        .privacy-title {
          display: block;
          color: rgba(0, 0, 0, 0.85);
          margin-bottom: 4px;
        }

        .privacy-desc {
          color: rgba(0, 0, 0, 0.45);
          font-size: 12px;
        }
      }
    }
  }

  .settings-footer {
    margin-top: 24px;
    padding-top: 24px;
    border-top: 1px solid #f0f0f0;
  }
}
</style> 