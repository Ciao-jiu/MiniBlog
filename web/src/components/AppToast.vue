<script setup>
  import { toastMessages } from '@/composables/useToast'
</script>

<template>
  <!-- 全局浮动通知，fixed 定位不占据文档流 -->
  <div class="toast-wrap" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="msg in toastMessages" :key="msg.id" class="toast" :class="`toast-${msg.type}`">
        {{ msg.text }}
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
  .toast-wrap {
    position: fixed;
    top: 72px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    pointer-events: none;
    width: min(90vw, 420px);
  }

  .toast {
    padding: 10px 20px;
    border-radius: 8px;
    color: #fff;
    font-size: 14px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    max-width: 100%;
    word-break: break-all;
  }

  .toast-success {
    background: #42b883;
  }

  .toast-error {
    background: #ff4d4f;
  }

  .toast-info {
    background: #334155;
  }

  /* 进入 / 离开动画 */
  .toast-enter-active,
  .toast-leave-active {
    transition: all 0.3s ease;
  }

  .toast-enter-from,
  .toast-leave-to {
    opacity: 0;
    transform: translateY(-12px);
  }
</style>
