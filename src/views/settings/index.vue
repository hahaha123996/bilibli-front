<template>
  <div class="settings">
    <a-card :bordered="false">
      <a-tabs v-model:activeKey="activeTab">
        <!-- 主题设置 -->
        <a-tab-pane key="theme" tab="主题设置">
          <div class="setting-section">
            <h3>主题模式</h3>
            <div class="theme-list">
              <div
                v-for="(name, key) in themeNames"
                :key="key"
                class="theme-item"
                :class="{ active: currentTheme === key }"
                @click="handleThemeChange(key)"
              >
                <div class="theme-preview" :class="key">
                  <div class="preview-sidebar"></div>
                  <div class="preview-content">
                    <div class="preview-header"></div>
                    <div class="preview-main"></div>
                  </div>
                </div>
                <div class="theme-name">{{ name }}</div>
              </div>
            </div>
          </div>

          <a-divider />

          <div class="setting-section">
            <h3>主题色</h3>
            <div class="color-list">
              <div
                v-for="color in themeColors"
                :key="color"
                class="color-item"
                :style="{ backgroundColor: color }"
                :class="{ active: currentPrimaryColor === color }"
                @click="handleColorChange(color)"
              >
                <check-outlined v-if="currentPrimaryColor === color" />
              </div>
            </div>
          </div>
        </a-tab-pane>

        <!-- 界面设置 -->
        <a-tab-pane key="layout" tab="界面设置">
          <div class="setting-section">
            <h3>导航模式</h3>
            <a-radio-group v-model:value="layoutSettings.navigationMode">
              <a-radio-button value="side">侧边菜单</a-radio-button>
              <a-radio-button value="top">顶部菜单</a-radio-button>
              <a-radio-button value="mix">混合菜单</a-radio-button>
            </a-radio-group>
          </div>

          <a-divider />

          <div class="setting-section">
            <h3>其他设置</h3>
            <div class="setting-list">
              <div class="setting-item">
                <span>固定头部</span>
                <a-switch v-model:checked="layoutSettings.fixedHeader" />
              </div>
              <div class="setting-item">
                <span>显示面包屑</span>
                <a-switch v-model:checked="layoutSettings.showBreadcrumb" />
              </div>
              <div class="setting-item">
                <span>显示页脚</span>
                <a-switch v-model:checked="layoutSettings.showFooter" />
              </div>
              <div class="setting-item">
                <span>菜单展开宽度</span>
                <a-slider
                  v-model:value="layoutSettings.sidebarWidth"
                  :min="200"
                  :max="300"
                  :step="10"
                />
              </div>
            </div>
          </div>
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
                  <span class="notification-title">视频审核提醒</span>
                  <span class="notification-desc">新视频待审核时提醒</span>
                </div>
                <a-switch v-model:checked="notificationSettings.audit" />
              </div>
              <div class="notification-item">
                <div class="notification-info">
                  <span class="notification-title">评论通知</span>
                  <span class="notification-desc">收到新评论时提醒</span>
                </div>
                <a-switch v-model:checked="notificationSettings.comment" />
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
        </a-tab-pane>
      </a-tabs>

      <!-- 保存按钮 -->
      <div class="settings-footer">
        <a-space>
          <a-button @click="resetSettings">重置</a-button>
          <a-button type="primary" :loading="saving" @click="saveSettings">
            保存设置
          </a-button>
        </a-space>
      </div>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import { useThemeStore } from '@/store/modules/theme'
import { themeNames } from '@/config/theme'
import { CheckOutlined } from '@ant-design/icons-vue'

const themeStore = useThemeStore()
const activeTab = ref('theme')
const saving = ref(false)

// 主题相关
const currentTheme = computed(() => themeStore.currentTheme)
const currentPrimaryColor = ref('#1890ff')

const themeColors = [
  '#1890ff',
  '#f5222d',
  '#fa541c',
  '#faad14',
  '#13c2c2',
  '#52c41a',
  '#2f54eb',
  '#722ed1'
]

// 布局设置
const layoutSettings = reactive({
  navigationMode: 'side',
  fixedHeader: true,
  showBreadcrumb: true,
  showFooter: true,
  sidebarWidth: 220
})

// 通知设置
const notificationSettings = reactive({
  system: true,
  audit: true,
  comment: true,
  methods: ['site', 'email']
})

// 主题切换
const handleThemeChange = (theme) => {
  themeStore.changeTheme(theme)
}

// 主题色切换
const handleColorChange = (color) => {
  currentPrimaryColor.value = color
  // TODO: 更新主题色
}

// 重置设置
const resetSettings = () => {
  // 重置主题
  themeStore.changeTheme('default')
  currentPrimaryColor.value = '#1890ff'

  // 重置布局
  Object.assign(layoutSettings, {
    navigationMode: 'side',
    fixedHeader: true,
    showBreadcrumb: true,
    showFooter: true,
    sidebarWidth: 220
  })

  // 重置通知
  Object.assign(notificationSettings, {
    system: true,
    audit: true,
    comment: true,
    methods: ['site', 'email']
  })

  message.success('已重置为默认设置')
}

// 保存设置
const saveSettings = async () => {
  try {
    saving.value = true
    // TODO: 调用保存设置的接口
    await new Promise(resolve => setTimeout(resolve, 1000))
    message.success('保存成功')
  } catch (error) {
    message.error('保存失败')
  } finally {
    saving.value = false
  }
}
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

  .theme-list {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;

    .theme-item {
      width: 100px;
      cursor: pointer;

      &.active .theme-preview {
        border-color: #1890ff;
      }

      .theme-preview {
        height: 80px;
        border: 2px solid #f0f0f0;
        border-radius: 4px;
        display: flex;
        overflow: hidden;
        transition: all 0.3s;

        &.default {
          .preview-sidebar {
            background: #001529;
          }
          .preview-header {
            background: #fff;
          }
        }

        &.dark {
          background: #141414;
          .preview-sidebar {
            background: #1f1f1f;
          }
          .preview-header {
            background: #1f1f1f;
          }
        }

        .preview-sidebar {
          width: 30%;
          height: 100%;
        }

        .preview-content {
          flex: 1;

          .preview-header {
            height: 20%;
            border-bottom: 1px solid rgba(0, 0, 0, 0.06);
          }

          .preview-main {
            height: 80%;
          }
        }
      }

      .theme-name {
        margin-top: 8px;
        text-align: center;
        color: rgba(0, 0, 0, 0.85);
      }
    }
  }

  .color-list {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;

    .color-item {
      width: 20px;
      height: 20px;
      border-radius: 2px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      transition: all 0.3s;

      &:hover {
        transform: scale(1.1);
      }

      &.active {
        box-shadow: 0 0 0 2px #fff, 0 0 0 4px currentColor;
      }
    }
  }

  .setting-list {
    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      span {
        color: rgba(0, 0, 0, 0.85);
      }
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

  .settings-footer {
    margin-top: 24px;
    text-align: right;
    border-top: 1px solid #f0f0f0;
    padding-top: 24px;
  }
}
</style> 