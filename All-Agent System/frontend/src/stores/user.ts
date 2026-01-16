import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useUserStore = defineStore("user", () => {
  const user = ref<string | null>(localStorage.getItem("username"));
  const token = ref<string | null>(localStorage.getItem("token"));
  const avatar = ref<string>("");

  // 初始化时尝试加载头像
  if (user.value) {
    const savedAvatar = localStorage.getItem(`avatar_${user.value}`);
    if (savedAvatar) {
      avatar.value = savedAvatar;
    }
  }

  const isAuthenticated = computed(() => !!token.value);

  function setUser(username: string, newToken: string) {
    user.value = username;
    token.value = newToken;
    localStorage.setItem("username", username);
    localStorage.setItem("token", newToken);

    // 登录时加载该用户的头像
    const savedAvatar = localStorage.getItem(`avatar_${username}`);
    avatar.value = savedAvatar || "";
  }

  function updateAvatar(base64: string) {
    avatar.value = base64;
    if (user.value) {
      localStorage.setItem(`avatar_${user.value}`, base64);
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    avatar.value = "";
    localStorage.removeItem("username");
    localStorage.removeItem("token");
  }

  function getAvatarByUsername(username: string): string | null {
    return localStorage.getItem(`avatar_${username}`);
  }

  return {
    user,
    token,
    avatar,
    isAuthenticated,
    setUser,
    updateAvatar,
    getAvatarByUsername,
    logout,
  };
});
