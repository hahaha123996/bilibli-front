<template>
  <div class="video-container">
    <div class="video-list">
      <div v-for="video in videoList" 
           :key="video.id" 
           class="video-item"
           @click="goToPlay(video.id)">
        <img :src="video.coverUrl" :alt="video.title">
        <div class="video-info">
          <h3>{{ video.title }}</h3>
          <p>播放次数: {{ video.views }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getVideoList } from '@/api/front/video'

export default {
  name: 'VideoIndex',
  data() {
    return {
      videoList: []
    }
  },
  created() {
    this.fetchVideos()
  },
  methods: {
    async fetchVideos() {
      try {
        const { data } = await getVideoList()
        this.videoList = data.list
      } catch (error) {
        console.error('获取视频列表失败:', error)
      }
    },
    goToPlay(id) {
      this.$router.push(`/video/play/${id}`)
    }
  }
}
</script>

<style scoped>
.video-container {
  padding: 20px;
}

.video-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.video-item {
  cursor: pointer;
  transition: transform 0.2s;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.video-item:hover {
  transform: translateY(-5px);
}

.video-item img {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

.video-info {
  padding: 10px;
}

.video-info h3 {
  margin: 0;
  font-size: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.video-info p {
  margin: 5px 0 0;
  font-size: 14px;
  color: #666;
}
</style> 