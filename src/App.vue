<template>
  <router-view></router-view>
</template>

<style>
/* 导入鸿蒙字体 */
@font-face {
  font-family: 'HarmonyOS Sans SC';
  src: url('/fonts/HarmonyOS_Sans_SC_Regular.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'HarmonyOS Sans SC';
  src: url('/fonts/HarmonyOS_Sans_SC_Medium.ttf') format('truetype');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'HarmonyOS Sans SC';
  src: url('/fonts/HarmonyOS_Sans_SC_Bold.ttf') format('truetype');
  font-weight: bold;
  font-style: normal;
  font-display: swap;
}

/* 全局样式 */
:root {
  --font-family: 'HarmonyOS Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
    'Noto Color Emoji';
}

html {
  font-family: var(--font-family);
}

body {
  margin: 0;
  padding: 0;
  font-family: var(--font-family);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 覆盖 Ant Design Vue 的默认字体 */
.ant-btn,
.ant-input,
.ant-select,
.ant-radio-button-wrapper,
.ant-checkbox-wrapper,
.ant-modal-title,
.ant-modal-content,
.ant-message,
.ant-notification,
.ant-popover-inner,
.ant-tooltip-inner,
.ant-menu,
.ant-table,
.ant-form,
.ant-card,
.ant-tabs {
  font-family: var(--font-family) !important;
}

/* 针对不同字重的设置 */
.font-regular {
  font-weight: normal;
}

.font-medium {
  font-weight: 500;
}

.font-bold {
  font-weight: bold;
}

#app {
  height: 100%;
}
</style> 