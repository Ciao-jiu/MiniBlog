import axios from 'axios'
import { useUserStore } from '@/stores/user'
import router from '@/router'
import { toast } from '@/composables/useToast'

// 统一封装的 axios 实例：baseURL 走 Vite 代理转发到 Go 后端
const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 请求拦截器：自动携带 JWT
request.interceptors.request.use((config) => {
  const userStore = useUserStore()
  if (userStore.token) {
    config.headers.Authorization = `Bearer ${userStore.token}`
  }
  return config
})

// 响应拦截器：解包 data、统一处理错误
request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status
    const message = error.response?.data?.error || '网络错误，请稍后重试'

    // 401 未认证：清理登录态并跳转登录页
    if (status === 401) {
      const isLoginRequest = error.config?.url?.endwith('/v1/login')
      if (!isLoginRequest) {
        const userStore = useUserStore()
        userStore.logout()
        toast.error('登录已过期，请重新登录')
        // 避免在登录页本身重复跳转
        if (router.currentRoute.value.path !== '/login') {
          router.push('/login')
        }
      }
    }

    // 把处理过的 message 挂到 error 上，方便页面统一读取
    error.message = message
    return Promise.reject(error)
  },
)

export default request
