import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 用户状态：持久化到 localStorage（pinia-plugin-persistedstate）
 * 存储 userId 便于前端做"是否作者"的判断
 */
export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref('')
    const username = ref('')
    const userId = ref(null)

    const isLoggedIn = computed(() => Boolean(token.value))

    function setAuth({ token: newToken, user }) {
      token.value = newToken
      username.value = user?.username || ''
      userId.value = user?.id ?? null
    }

    function logout() {
      token.value = ''
      username.value = ''
      userId.value = null
    }

    return { token, username, userId, isLoggedIn, setAuth, logout }
  },
  {
    persist: true,
  },
)
