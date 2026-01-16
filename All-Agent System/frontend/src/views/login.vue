<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "../stores/user";
import axios from "axios";
import { ElMessage } from "element-plus";
import { particlesConfig } from "../config/particles";

const router = useRouter();
const userStore = useUserStore();

const username = ref("");
const password = ref("");
const loading = ref(false);
const displayAvatar = ref(
  "https://api.iconify.design/fluent-emoji-flat:robot.svg"
);

// 监听用户名输入，动态切换头像
watch(username, (newVal) => {
  if (newVal) {
    const savedAvatar = userStore.getAvatarByUsername(newVal);
    if (savedAvatar) {
      displayAvatar.value = savedAvatar;
      return;
    }
  }
  displayAvatar.value =
    "https://api.iconify.design/fluent-emoji-flat:robot.svg";
});

const handleLogin = async () => {
  if (!username.value || !password.value) {
    ElMessage.warning("请输入用户名和密码");
    return;
  }

  loading.value = true;
  try {
    // 假设后端运行在 8000 端口
    const response = await axios.post("http://127.0.0.1:8000/login", {
      username: username.value,
      password: password.value,
    });

    userStore.setUser(response.data.username, response.data.token);
    ElMessage.success("登录成功");
    router.push("/");
  } catch (error) {
    ElMessage.error("登录失败：用户名或密码错误");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="login-container">
    <vue-particles id="tsparticles" :options="particlesConfig" />
    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <img :src="displayAvatar" class="logo" alt="Logo" />
          <h2>智能体管理系统</h2>
        </div>
      </template>
      <el-form @submit.prevent="handleLogin">
        <el-form-item>
          <el-input
            v-model="username"
            placeholder="用户名"
            prefix-icon="User"
          />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model="password"
            type="password"
            placeholder="密码"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            :loading="loading"
            @click="handleLogin"
            class="login-btn"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
      <div class="tips">
        <p>默认用户：魏子政 / 何来利 / 张春波</p>
        <p>密码：123</p>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

#tsparticles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.login-card {
  width: 400px;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.logo {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: cover;
}

.login-btn {
  width: 100%;
}

.tips {
  margin-top: 20px;
  font-size: 12px;
  color: #909399;
  text-align: center;
}
</style>
