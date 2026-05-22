<template>
  <div ref="artRef" class="art-player-wrapper">
    <div v-if="loading" class="loading-mask">
      <a-spin size="large" />
    </div>
    <div v-if="error" class="error-mask">
      <div class="error-content">
        <exclamation-circle-outlined />
        <span>{{ errorMessage }}</span>
        <template v-if="isVipError">
          <div class="vip-tip">开通 VIP 畅享所有视频</div>
          <a-button type="primary" @click="handleBuyVip">
            立即开通
          </a-button>
        </template>
        <template v-else>
          <a-button 
            type="link" 
            size="small"
            @click="handleRetry"
          >
            重试
          </a-button>
        </template>
      </div>
      <img 
        class="error-placeholder" 
        :src="isVipError ? vipLockImage : errorImage"
        :alt="isVipError ? 'VIP 专享' : '加载失败'"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import Artplayer from 'artplayer'
import { message } from 'ant-design-vue'
import { ExclamationCircleOutlined } from '@ant-design/icons-vue'
import { checkVideoVip } from '@/api/video'

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  poster: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  videoId: {
    type: [Number, String],
    required: true
  }
})

const emit = defineEmits(['error'])

const artRef = ref(null)
const loading = ref(true)
const error = ref(false)
const errorMessage = ref('')
const isVipError = ref(false)
const vipLockImage = 'path/to/vip-lock-image.png'
const errorImage = 'path/to/error-image.png'
let art = null

const destroyPlayer = () => {
  try {
    if (art) {
      art.destroy()
      art = null
    }
  } catch (error) {
    console.error('Destroy player error:', error)
  }
}

const checkVipAccess = async () => {
  try {
    const res = await checkVideoVip(props.videoId)
    if (res.code === 0) {
      return true
    }
    errorMessage.value = res.message
    isVipError.value = true
    error.value = true
    return false
  } catch (error) {
    console.error('Check VIP access error:', error)
    return false
  }
}

const initPlayer = async () => {
  try {
    error.value = false
    loading.value = true
    isVipError.value = false
    
    destroyPlayer()
    
    await nextTick()
    
    if (!artRef.value) return

    art = new Artplayer({
      container: artRef.value,
      url: props.src,
      poster: props.poster,
      title: props.title,
      volume: 0.7,
      isLive: false,
      muted: false,
      autoplay: false,
      pip: true,
      autoSize: false,
      autoMini: true,
      screenshot: true,
      setting: true,
      loop: false,
      flip: true,
      playbackRate: true,
      aspectRatio: true,
      fullscreen: true,
      fullscreenWeb: true,
      miniProgressBar: true,
      mutex: true,
      backdrop: true,
      playsInline: true,
      autoPlayback: false,
      airplay: true,
      theme: '#1890ff',
      lang: navigator.language.toLowerCase(),
      whitelist: ['*'],
      moreVideoAttr: {
        crossOrigin: 'anonymous',
      }
    })

    art.on('error', () => {
      error.value = true
      loading.value = false
      emit('error')
    })

    art.on('ready', () => {
      loading.value = false
    })

  } catch (err) {
    console.error('Init player error:', err)
    error.value = true
    loading.value = false
    errorMessage.value = '视频加载失败'
    emit('error')
  }
}

// 监听源变化
watch(() => props.src, (newVal) => {
  if (newVal) {
    error.value = false
    loading.value = true
    nextTick(() => {
      initPlayer()
    })
  }
})

onMounted(() => {
  if (props.src) {
    initPlayer()
  }
})

onBeforeUnmount(() => {
  destroyPlayer()
})

// 添加重试功能
const handleRetry = () => {
  error.value = false
  loading.value = true
  initPlayer()
}

const handleBuyVip = () => {
  // 跳转到 VIP 购买页面
  router.push('/vip')
}
</script>

<style lang="less" scoped>
.art-player-wrapper {
  width: 100%;
  height: 100%;
  background: #000;
  position: relative;
  aspect-ratio: 16/9;

  :deep(.art-video-player) {
    width: 100% !important;
    height: 100% !important;
  }

  :deep(.art-video) {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .loading-mask,
  .error-mask {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.65);
    color: #fff;
    
    .error-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 16px;
      z-index: 1;
      
      .anticon {
        font-size: 32px;
        margin-bottom: 8px;
        color: #ff4d4f;
      }
      
      span {
        font-size: 14px;
        margin-bottom: 8px;
      }
    }
    
    .error-placeholder {
      position: absolute;
      width: 200px;
      height: auto;
      opacity: 0.2;
    }
  }

  .error-mask {
    .error-content {
      .vip-tip {
        color: #faad14;
        margin: 8px 0;
        font-size: 14px;
      }
    }
  }
}
</style> 