<template>
  <div class="video-play">
    <div v-if="needVip" class="vip-mask">
      <div class="vip-tip">
        <h3>此视频需要VIP会员才能观看</h3>
        <el-button type="primary" @click="goToVip">开通VIP</el-button>
      </div>
    </div>

    <div class="player-container">
      <video
        ref="videoPlayer"
        class="video-player"
        controls
        :src="videoUrl"
        @play="handlePlay"
        @pause="handlePause"
        @timeupdate="handleTimeUpdate"
        @ended="handleEnded"
      ></video>
    </div>
    
    <div class="video-info">
      <h1>{{ videoTitle }}</h1>
      <div class="meta-info">
        <span>播放次数: {{ playCount }}</span>
        <span>上传时间: {{ uploadTime }}</span>
        <div class="action-buttons">
          <el-button :type="isLiked ? 'primary' : ''" @click="handleLike">
            <i class="el-icon-thumb"></i> {{ likeCount }}
          </el-button>
          <el-button :type="isCollected ? 'primary' : ''" @click="handleCollect">
            <i class="el-icon-star-off"></i> 收藏
          </el-button>
        </div>
      </div>
      <div class="video-desc">
        {{ description }}
      </div>
    </div>

    <div class="related-videos">
      <h3>相关推荐</h3>
      <div class="video-grid">
        <div v-for="video in relatedVideos" :key="video.id" class="video-item" @click="playVideo(video.id)">
          <img :src="video.cover" :alt="video.title">
          <div class="video-title">{{ video.title }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { checkVideoVip, getVideoDetails, getRelatedVideos, likeVideo, collectVideo } from '@/api/video'

export default {
  name: 'VideoPlay',
  data() {
    return {
      videoUrl: '',
      videoTitle: '',
      playCount: 0,
      uploadTime: '',
      description: '',
      needVip: false,
      isLiked: false,
      likeCount: 0,
      isCollected: false,
      currentTime: 0,
      relatedVideos: [],
      playTimer: null
    }
  },
  created() {
    const videoId = this.$route.params.id
    this.checkVipPermission(videoId)
    this.fetchVideoDetails(videoId)
    this.fetchRelatedVideos(videoId)
    this.loadPlayProgress()
  },
  beforeUnmount() {
    this.savePlayProgress()
    if (this.playTimer) {
      clearInterval(this.playTimer)
    }
  },
  methods: {
    async checkVipPermission(id) {
      try {
        const { data } = await checkVideoVip(id)
        this.needVip = data.needVip && !data.hasVip
      } catch (error) {
        this.$message.error('权限检查失败')
      }
    },
    async fetchVideoDetails(id) {
      try {
        const response = await getVideoDetails(id)
        const { videoUrl, title, playCount, uploadTime, description, isLiked, likeCount, isCollected } = response.data
        Object.assign(this, { videoUrl, videoTitle: title, playCount, uploadTime, description, isLiked, likeCount, isCollected })
      } catch (error) {
        this.$message.error('获取视频信息失败')
      }
    },
    async fetchRelatedVideos(id) {
      try {
        const response = await getRelatedVideos(id)
        this.relatedVideos = response.data
      } catch (error) {
        console.error('获取相关视频失败', error)
      }
    },
    handleTimeUpdate(e) {
      this.currentTime = e.target.currentTime
    },
    savePlayProgress() {
      const videoId = this.$route.params.id
      localStorage.setItem(`video_progress_${videoId}`, this.currentTime)
    },
    loadPlayProgress() {
      const videoId = this.$route.params.id
      const savedTime = localStorage.getItem(`video_progress_${videoId}`)
      if (savedTime && this.$refs.videoPlayer) {
        this.$refs.videoPlayer.currentTime = parseFloat(savedTime)
      }
    },
    handlePlay() {
      if (this.needVip) {
        this.$refs.videoPlayer.pause()
        return
      }
      this.startPlayTimer()
    },
    startPlayTimer() {
      this.playTimer = setInterval(() => {
        this.savePlayProgress()
      }, 5000)
    },
    handlePause() {
      if (this.playTimer) {
        clearInterval(this.playTimer)
      }
      this.savePlayProgress()
    },
    handleEnded() {
      this.savePlayProgress()
    },
    async handleLike() {
      try {
        await likeVideo(this.$route.params.id)
        this.isLiked = !this.isLiked
        this.likeCount += this.isLiked ? 1 : -1
      } catch (error) {
        this.$message.error('操作失败')
      }
    },
    async handleCollect() {
      try {
        await collectVideo(this.$route.params.id)
        this.isCollected = !this.isCollected
        this.$message.success(this.isCollected ? '收藏成功' : '取消收藏')
      } catch (error) {
        this.$message.error('操作失败')
      }
    },
    goToVip() {
      this.$router.push('/vip')
    },
    playVideo(id) {
      this.$router.push(`/videos/play/${id}`)
    }
  }
}
</script>

<style scoped>
.video-play {
  padding: 20px;
}

.player-container {
  position: relative;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  background: #000;
}

.vip-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.vip-tip {
  text-align: center;
  color: #fff;
}

.video-player {
  width: 100%;
  height: auto;
}

.video-info {
  max-width: 1000px;
  margin: 20px auto;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
}

.meta-info {
  margin: 10px 0;
  color: #666;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.related-videos {
  max-width: 1000px;
  margin: 20px auto;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 10px;
}

.video-item {
  cursor: pointer;
  transition: transform 0.2s;
}

.video-item:hover {
  transform: translateY(-5px);
}

.video-item img {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
  border-radius: 4px;
}

.video-title {
  margin-top: 8px;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style> 