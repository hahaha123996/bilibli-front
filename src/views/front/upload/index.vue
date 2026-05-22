<template>
  <div class="upload">
    <!-- 上传步骤 -->
    <a-steps :current="currentStep" class="steps">
      <a-step title="上传视频" />
      <a-step title="填写信息" />
      <a-step title="等待审核" />
    </a-steps>

    <!-- 上传区域 -->
    <div v-if="currentStep === 0" class="upload-area">
      <a-upload-dragger
        v-model:fileList="fileList"
        name="video"
        :multiple="false"
        :before-upload="beforeUpload"
        :customRequest="handleUpload"
        :showUploadList="false"
      >
        <div class="upload-content">
          <p class="upload-icon">
            <upload-outlined />
          </p>
          <p class="upload-text">点击或拖拽视频文件到此区域上传</p>
          <p class="upload-hint">支持 MP4、AVI、MOV 等主流格式，单个文件不超过 500MB</p>
        </div>
      </a-upload-dragger>

      <!-- 上传进度 -->
      <div class="upload-progress" v-if="uploading">
        <div class="progress-info">
          <div class="file-info">
            <video-camera-outlined />
            <span class="filename">{{ currentFile?.name }}</span>
          </div>
          <span class="progress-text">{{ uploadProgress }}%</span>
        </div>
        <a-progress :percent="uploadProgress" :show-info="false" status="active" />
      </div>
    </div>

    <!-- 视频信息表单 -->
    <div v-if="currentStep === 1" class="video-form">
      <a-form
        ref="formRef"
        :model="formState"
        :rules="rules"
        :label-col="{ span: 4 }"
        :wrapper-col="{ span: 16 }"
      >
        <a-form-item label="视频封面" name="coverUrl">
          <div class="cover-upload">
            <div class="cover-preview" v-if="formState.coverUrl">
              <img :src="formState.coverUrl" alt="封面">
              <div class="cover-actions">
                <a-button type="primary" size="small" @click="handleReuploadCover">
                  重新上传
                </a-button>
              </div>
            </div>
            <a-upload
              v-else
              name="cover"
              list-type="picture-card"
              :show-upload-list="false"
              :before-upload="beforeUploadCover"
              :customRequest="handleUploadCover"
            >
              <div>
                <plus-outlined />
                <div style="margin-top: 8px">上传封面</div>
              </div>
            </a-upload>
          </div>
          <div class="form-tips">支持 JPG、PNG 格式，建议尺寸 1920x1080</div>
        </a-form-item>

        <a-form-item label="视频标题" name="title">
          <a-input 
            v-model:value="formState.title" 
            placeholder="请输入视频标题"
            :maxLength="50"
            show-count
          />
        </a-form-item>

        <a-form-item label="视频分类" name="categoryId">
          <a-select
            v-model:value="formState.categoryId"
            placeholder="请选择视频分类"
          >
            <a-select-option 
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </a-select-option>
          </a-select>
        </a-form-item>

        <a-form-item label="视频描述" name="description">
          <a-textarea
            v-model:value="formState.description"
            placeholder="请输入视频描述"
            :rows="4"
            :maxLength="200"
            show-count
          />
        </a-form-item>

        <a-form-item label="视频标签" name="tags">
          <a-select
            v-model:value="formState.tags"
            mode="tags"
            placeholder="请输入标签，按回车确认"
            :maxTagCount="5"
          />
          <div class="form-tips">最多添加5个标签</div>
        </a-form-item>

        <a-form-item label="设为VIP" name="isVip">
          <a-switch v-model:checked="formState.isVip" />
          <span class="vip-tip" v-if="!userStore.userInfo?.isVip">
            开通VIP后可设置VIP专属视频
            <a @click="$router.push('/vip')">立即开通</a>
          </span>
        </a-form-item>

        <a-form-item :wrapper-col="{ offset: 4 }">
          <a-space>
            <a-button @click="currentStep = 0">上一步</a-button>
            <a-button type="primary" @click="handleSubmit">提交审核</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </div>

    <!-- 等待审核 -->
    <div v-if="currentStep === 2" class="submit-success">
      <div class="success-icon">
        <check-circle-outlined />
      </div>
      <h2>提交成功</h2>
      <p>视频已提交审核，请耐心等待</p>
      <div class="success-actions">
        <a-space>
          <a-button @click="$router.push('/')">返回首页</a-button>
          <a-button type="primary" @click="resetUpload">继续上传</a-button>
        </a-space>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { message } from 'ant-design-vue'
import {
  UploadOutlined,
  VideoCameraOutlined,
  PlusOutlined,
  CheckCircleOutlined
} from '@ant-design/icons-vue'

const router = useRouter()
const userStore = useUserStore()

// 上传步骤
const currentStep = ref(0)

// 上传相关
const fileList = ref([])
const currentFile = ref(null)
const uploading = ref(false)
const uploadProgress = ref(0)

// 分类数据
const categories = ref([
  { id: 1, name: '游戏' },
  { id: 2, name: '音乐' },
  { id: 3, name: '动画' },
  { id: 4, name: '科技' },
  { id: 5, name: '生活' },
  { id: 6, name: '美食' },
  { id: 7, name: '时尚' },
  { id: 8, name: '运动' }
])

// 表单相关
const formRef = ref()
const formState = reactive({
  title: '',
  categoryId: undefined,
  description: '',
  tags: [],
  coverUrl: '',
  isVip: false
})

// 表单验证规则
const rules = {
  title: [
    { required: true, message: '请输入视频标题' },
    { max: 50, message: '标题最多50个字符' }
  ],
  categoryId: [
    { required: true, message: '请选择视频分类' }
  ],
  description: [
    { required: true, message: '请输入视频描述' },
    { max: 200, message: '描述最多200个字符' }
  ],
  coverUrl: [
    { required: true, message: '请上传视频封面' }
  ]
}

// 上传前检查
const beforeUpload = (file) => {
  // 检查文件类型
  const isVideo = file.type.startsWith('video/')
  if (!isVideo) {
    message.error('只能上传视频文件！')
    return false
  }

  // 检查文件大小
  const isLt500M = file.size / 1024 / 1024 < 500
  if (!isLt500M) {
    message.error('视频必须小于 500MB！')
    return false
  }

  return true
}

// 处理视频上传
const handleUpload = async ({ file, onProgress }) => {
  uploading.value = true
  currentFile.value = file
  
  try {
    // 模拟上传进度
    const timer = setInterval(() => {
      if (uploadProgress.value < 99) {
        uploadProgress.value += 1
        onProgress({ percent: uploadProgress.value })
      } else {
        clearInterval(timer)
        // 模拟上传完成
        setTimeout(() => {
          uploadProgress.value = 100
          onProgress({ percent: 100 })
          message.success('视频上传成功')
          currentStep.value = 1
        }, 500)
      }
    }, 100)
  } catch (error) {
    message.error('上传失败')
  } finally {
    uploading.value = false
  }
}

// 封面上传前检查
const beforeUploadCover = (file) => {
  const isImage = file.type.startsWith('image/')
  if (!isImage) {
    message.error('只能上传图片文件！')
    return false
  }

  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isLt2M) {
    message.error('图片必须小于 2MB！')
    return false
  }

  return true
}

// 处理封面上传
const handleUploadCover = async ({ file }) => {
  try {
    // TODO: 调用上传接口
    // 模拟上传
    await new Promise(resolve => setTimeout(resolve, 1000))
    formState.coverUrl = URL.createObjectURL(file)
    message.success('封面上传成功')
  } catch (error) {
    message.error('上传失败')
  }
}

// 重新上传封面
const handleReuploadCover = () => {
  formState.coverUrl = ''
}

// 提交表单
const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    // TODO: 调用提交接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    message.success('提交成功')
    currentStep.value = 2
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 重置上传
const resetUpload = () => {
  currentStep.value = 0
  fileList.value = []
  currentFile.value = null
  uploading.value = false
  uploadProgress.value = 0
  formState.title = ''
  formState.categoryId = undefined
  formState.description = ''
  formState.tags = []
  formState.coverUrl = ''
  formState.isVip = false
}
</script>

<style lang="less" scoped>
.upload {
  padding: 24px;
  background: #fff;
  min-height: calc(100vh - 64px);

  .steps {
    max-width: 800px;
    margin: 0 auto 48px;
  }

  .upload-area {
    max-width: 800px;
    margin: 0 auto;

    .upload-content {
      padding: 32px;

      .upload-icon {
        font-size: 48px;
        color: #1890ff;
        margin-bottom: 16px;
      }

      .upload-text {
        font-size: 16px;
        color: rgba(0, 0, 0, 0.85);
        margin-bottom: 8px;
      }

      .upload-hint {
        color: rgba(0, 0, 0, 0.45);
      }
    }

    .upload-progress {
      margin-top: 24px;
      padding: 16px;
      background: #f5f5f5;
      border-radius: 4px;

      .progress-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;

        .file-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(0, 0, 0, 0.85);

          .filename {
            max-width: 300px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }

        .progress-text {
          color: rgba(0, 0, 0, 0.45);
        }
      }
    }
  }

  .video-form {
    max-width: 800px;
    margin: 0 auto;

    .cover-upload {
      .cover-preview {
        position: relative;
        width: 300px;
        height: 169px;
        border-radius: 4px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cover-actions {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 8px;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.5));
          opacity: 0;
          transition: opacity 0.3s;
        }

        &:hover .cover-actions {
          opacity: 1;
        }
      }
    }

    .form-tips {
      margin-top: 4px;
      color: rgba(0, 0, 0, 0.45);
      font-size: 12px;
    }

    .vip-tip {
      margin-left: 8px;
      color: rgba(0, 0, 0, 0.45);
      
      a {
        color: #1890ff;
      }
    }
  }

  .submit-success {
    text-align: center;
    padding: 48px 0;

    .success-icon {
      font-size: 72px;
      color: #52c41a;
      margin-bottom: 24px;
    }

    h2 {
      margin: 0 0 16px;
      font-size: 24px;
      font-weight: 500;
    }

    p {
      margin: 0 0 24px;
      color: rgba(0, 0, 0, 0.45);
    }
  }
}
</style> 