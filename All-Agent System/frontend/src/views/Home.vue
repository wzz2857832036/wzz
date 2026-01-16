<script setup lang="ts">
import { ref, computed } from "vue";
import { useUserStore } from "../stores/user";
import { useRouter } from "vue-router";
import { toolsConfig, type Tool } from "../config/tools";
import { UserFilled, SwitchButton } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";

const userStore = useUserStore();
const router = useRouter();
const fileInput = ref<HTMLInputElement | null>(null);

const currentTool = ref<Tool | null>(null);

// 根据当前用户权限过滤工具列表
const filteredTools = computed(() => {
  const currentUser = userStore.user;
  if (!currentUser) return [];
  return toolsConfig.filter((tool) => tool.visibleFor[currentUser]);
});

const selectTool = (tool: Tool) => {
  currentTool.value = tool;
};

const logout = () => {
  userStore.logout();
  router.push("/login");
};

// 触发文件选择
const triggerFileInput = () => {
  fileInput.value?.click();
};

// 处理文件上传
const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];

    // 检查文件大小 (限制为 2MB)
    if (file.size > 2 * 1024 * 1024) {
      ElMessage.warning("图片大小不能超过 2MB");
      return;
    }

    // 检查文件类型
    if (!file.type.startsWith("image/")) {
      ElMessage.warning("请选择图片文件");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        userStore.updateAvatar(e.target.result as string);
        ElMessage.success("头像更新成功");
      }
    };
    reader.readAsDataURL(file);
  }
  // 清空 input，允许重复选择同一文件
  if (target.value) {
    target.value = "";
  }
};
</script>

<template>
  <div class="main-layout">
    <!-- 左侧侧边栏 -->
    <div class="sidebar">
      <div class="user-info">
        <input
          type="file"
          ref="fileInput"
          accept="image/*"
          style="display: none"
          @change="handleFileChange"
        />
        <el-avatar
          :icon="UserFilled"
          :src="userStore.avatar || undefined"
          class="user-avatar"
          @click="triggerFileInput"
          title="点击更换头像"
        />
        <span class="username">{{ userStore.user }}</span>
        <el-button
          link
          :icon="SwitchButton"
          @click="logout"
          class="logout-btn"
          title="退出登录 "
        />
      </div>

      <div class="tools-list">
        <div
          v-for="(tool, index) in filteredTools"
          :key="index"
          class="tool-item"
          :class="{ active: currentTool === tool }"
          @click="selectTool(tool)"
        >
          {{ tool.name }}
        </div>
      </div>
    </div>

    <!-- 右侧内容区域 -->
    <div class="content">
      <div v-if="currentTool" class="iframe-container">
        <!-- 如果 url 为空，显示提示 -->
        <div v-if="!currentTool.url" class="empty-state">
          <h3>{{ currentTool.name }}</h3>
          <p>暂无配置链接</p>
        </div>
        <iframe v-else :src="currentTool.url" frameborder="0"></iframe>
      </div>
      <div v-else class="welcome-state">
        <h2>欢迎使用智能体管理系统</h2>
        <p>请在左侧选择一个工具开始使用</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-layout {
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: #f5f5f5;
}

.sidebar {
  width: 250px;
  background-color: #2e2e2e; /* 深色背景，仿微信 */
  display: flex;
  flex-direction: column;
  color: #fff;
  flex-shrink: 0;
}

.user-info {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #262626;
  border-bottom: 1px solid #3d3d3d;
}

.user-avatar {
  cursor: pointer;
  transition: transform 0.2s;
}

.user-avatar:hover {
  transform: scale(1.1);
  filter: brightness(0.9);
}

.username {
  flex: 1;
  font-weight: bold;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.logout-btn {
  background-color: #ffffff !important;
  color: #f56c6c !important;
  border: 3px solid rgb(184, 48, 48) !important;
}

.logout-btn:hover {
  background-color: #ffefefcb !important;
  color: #f56c6c !important;
  border-color: #f56c6c !important;
}
.logout-btn:focus {
  background-color: #ffefefcb !important;
  color: #f56c6c !important;
  border-color: #f56c6c !important;
}

.tools-list {
  flex: 1;
  overflow-y: auto;
  padding: 10px 0;
}

/* 滚动条样式 */
.tools-list::-webkit-scrollbar {
  width: 6px;
}
.tools-list::-webkit-scrollbar-thumb {
  background: #4a4a4a;
  border-radius: 3px;
}

.tool-item {
  padding: 12px 20px;
  cursor: pointer;
  transition: background-color 0.2s;
  font-size: 14px;
  color: #ccc;
}

.tool-item:hover {
  background-color: #3a3a3a;
  color: #fff;
}

.tool-item.active {
  background-color: #07c160; /* 微信绿 */
  color: #fff;
}

.content {
  flex: 1;
  background-color: #fff;
  display: flex;
  flex-direction: column;
}

.iframe-container {
  width: 100%;
  height: 100%;
}

iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.empty-state,
.welcome-state {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #909399;
}
</style>
