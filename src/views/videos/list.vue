<template>
  <div class="video-list">
    <div class="table-operations">
      <a-space>
        <a-input-search
          v-model:value="searchQuery"
          placeholder="搜索视频"
          @search="handleSearch"
        />
        <a-select
          v-model:value="categoryId"
          style="width: 200px"
          placeholder="选择分类"
          @change="handleCategoryChange"
        >
          <a-select-option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </a-select-option>
        </a-select>
      </a-space>
    </div>

    <a-table
      :columns="columns"
      :data-source="videoList"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'cover'">
          <img :src="record.coverUrl" :alt="record.title" style="width: 100px" />
        </template>
        
        <template v-if="column.key === 'status'">
          <a-tag :color="getStatusColor(record.status)">
            {{ getStatusText(record.status) }}
          </a-tag>
        </template>

        <template v-if="column.key === 'action'">
          <a-space>
            <a-button type="link" @click="handleEdit(record)">编辑</a-button>
            <a-popconfirm
              title="确定要删除这个视频吗？"
              @confirm="handleDelete(record)"
            >
              <a-button type="link" danger>删除</a-button>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:visible="editModalVisible"
      title="编辑视频信息"
      @ok="handleEditSubmit"
    >
      <a-form :model="editForm" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
        <a-form-item label="标题">
          <a-input v-model:value="editForm.title" />
        </a-form-item>
        <a-form-item label="分类">
          <a-select v-model:value="editForm.categoryId">
            <a-select-option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="描述">
          <a-textarea v-model:value="editForm.description" :rows="4" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import { getVideoList, getCategories, updateVideo, deleteVideo } from '@/api/video'  // 修改导入路径

export default {
  name: 'VideoList',  // 修改组件名
  setup() {
    // ... 其他代码保持不变
  }
}
</script>

<style scoped>
.video-list {
  padding: 24px;
}

.table-operations {
  margin-bottom: 16px;
}
</style> 