import { reactive, readonly } from 'vue'

/**
 * 轻量级全局 Toast 通知（替代 alert，体验更好且可测试）
 * 用法：import { toast } from '@/composables/useToast'
 *       toast.success('发布成功')
 */
const messages = reactive([])
let seed = 0

function push(type, text, duration = 2500) {
  const id = ++seed
  messages.push({ id, type, text })
  setTimeout(() => remove(id), duration)
}

function remove(id) {
  const index = messages.findIndex((m) => m.id === id)
  if (index > -1) messages.splice(index, 1)
}

export const toast = {
  success: (text, duration) => push('success', text, duration),
  error: (text, duration) => push('error', text, duration ?? 3500),
  info: (text, duration) => push('info', text, duration),
}

/** 供 AppToast 组件只读渲染 */
export const toastMessages = readonly(messages)
