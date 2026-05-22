<template>
  <div class="register-container">
    <a-card class="register-card" title="注册账号">
      <a-form
        :model="formState"
        name="register"
        @finish="onFinish"
        :loading="loading"
      >
        <a-form-item
          name="username"
          :rules="[
            { required: true, message: '请输入用户名!' },
            { min: 4, message: '用户名至少4个字符' }
          ]"
        >
          <a-input 
            v-model:value="formState.username" 
            placeholder="请输入用户名"
            size="large"
          >
            <template #prefix>
              <UserOutlined />
            </template>
          </a-input>
        </a-form-item>

        <a-form-item
          name="email"
          :rules="[
            { required: true, message: '请输入邮箱!' },
            { type: 'email', message: '请输入正确的邮箱格式!' }
          ]"
        >
          <a-input 
            v-model:value="formState.email" 
            placeholder="请输入邮箱"
            size="large"
          >
            <template #prefix>
              <MailOutlined />
            </template>
          </a-input>
        </a-form-item>

        <a-form-item
          name="phone"
          :rules="[
            { required: true, message: '请输入手机号!' },
            { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号!' }
          ]"
        >
          <a-input 
            v-model:value="formState.phone" 
            placeholder="请输入手机号"
            size="large"
          >
            <template #prefix>
              <PhoneOutlined />
            </template>
          </a-input>
        </a-form-item>

        <a-form-item
          name="password"
          :rules="[
            { required: true, message: '请输入密码!' },
            { min: 6, message: '密码至少6个字符' }
          ]"
        >
          <a-input-password 
            v-model:value="formState.password" 
            placeholder="请输入密码"
            size="large"
          >
            <template #prefix>
              <LockOutlined />
            </template>
          </a-input-password>
        </a-form-item>

        <a-form-item
          name="confirmPassword"
          :rules="[
            { required: true, message: '请确认密码!' },
            { validator: validateConfirmPassword }
          ]"
        >
          <a-input-password 
            v-model:value="formState.confirmPassword" 
            placeholder="请确认密码"
            size="large"
          >
            <template #prefix>
              <LockOutlined />
            </template>
          </a-input-password>
        </a-form-item>

        <a-form-item>
          <a-checkbox v-model:checked="formState.agreement">
            我已阅读并同意
            <a href="#" @click.prevent="showAgreement">《用户协议》</a>
            和
            <a href="#" @click.prevent="showPrivacy">《隐私政策》</a>
          </a-checkbox>
        </a-form-item>

        <a-form-item>
          <a-button 
            type="primary" 
            html-type="submit" 
            :loading="loading" 
            :disabled="!formState.agreement"
            block
            size="large"
          >
            注册
          </a-button>
          <div class="register-links">
            已有账号？
            <router-link to="/login">立即登录</router-link>
          </div>
        </a-form-item>
      </a-form>
    </a-card>

    <!-- 用户协议模态框 -->
    <a-modal
      v-model:visible="agreementVisible"
      title="用户协议"
      :footer="null"
      width="600px"
    >
      <div class="agreement-content">
        <h3>用户协议</h3>
        <p>欢迎使用我们的服务！请仔细阅读以下条款：</p>
        <ol>
          <li>用户在使用本服务时必须遵守中华人民共和国相关法律法规。</li>
          <li>用户注册时提供的所有信息必须真实、准确。</li>
          <li>用户应妥善保管账号密码，因账号密码保管不善造成的损失由用户自行承担。</li>
          <li>用户不得利用本服务从事违法违规活动。</li>
          <li>用户上传的内容必须符合相关法律法规。</li>
        </ol>
      </div>
    </a-modal>

    <!-- 隐私政策模态框 -->
    <a-modal
      v-model:visible="privacyVisible"
      title="隐私政策"
      :footer="null"
      width="600px"
    >
      <div class="privacy-content">
        <h3>隐私政策</h3>
        <p>我们非常重视用户的隐私保护：</p>
        <ol>
          <li>我们会收集必要的用户信息用于提供服务。</li>
          <li>我们采用业界标准的安全措施保护用户信息。</li>
          <li>未经用户同意，我们不会向第三方分享用户信息。</li>
          <li>用户有权查看、修改和删除其个人信息。</li>
          <li>我们会定期更新隐私政策，并及时通知用户。</li>
        </ol>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  LockOutlined
} from '@ant-design/icons-vue'

const router = useRouter()
const loading = ref(false)
const agreementVisible = ref(false)
const privacyVisible = ref(false)

const formState = reactive({
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agreement: false
})

// 验证确认密码
const validateConfirmPassword = async (rule, value) => {
  if (value && value !== formState.password) {
    return Promise.reject('两次输入的密码不一致')
  }
  return Promise.resolve()
}

// 显示用户协议
const showAgreement = () => {
  agreementVisible.value = true
}

// 显示隐私政策
const showPrivacy = () => {
  privacyVisible.value = true
}

// 提交表单
const onFinish = async () => {
  if (!formState.agreement) {
    message.warning('请阅读并同意用户协议和隐私政策')
    return
  }

  try {
    loading.value = true
    // TODO: 调用注册接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    message.success('注册成功')
    router.push('/login')
  } catch (error) {
    message.error(error.message || '注册失败')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="less" scoped>
.register-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f0f2f5;
  background-image: url('@/assets/login-bg.svg');
  background-repeat: no-repeat;
  background-position: center 110px;
  background-size: 100%;
}

.register-card {
  width: 400px;
  margin-top: -100px;
  
  :deep(.ant-card-head) {
    text-align: center;
    font-size: 24px;
    font-weight: bold;
  }
}

.register-links {
  margin-top: 16px;
  text-align: center;
}

.agreement-content,
.privacy-content {
  max-height: 400px;
  overflow-y: auto;
  padding: 0 16px;

  h3 {
    margin-bottom: 16px;
  }

  p {
    margin-bottom: 16px;
    color: rgba(0, 0, 0, 0.65);
  }

  ol {
    padding-left: 24px;
    
    li {
      margin-bottom: 12px;
      color: rgba(0, 0, 0, 0.65);
    }
  }
}
</style> 