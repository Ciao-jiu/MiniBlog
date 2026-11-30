<script setup>
  import { computed } from 'vue'
  import { avatarColor } from '@/utils/format'

  const props = defineProps({
    name: { type: String, default: '?' },
    size: { type: Number, default: 40 },
  })

  /** 取用户名首字符生成彩色头像，颜色由用户名哈希决定 */
  const initial = computed(() => (props.name || '?').charAt(0).toUpperCase())
  const bg = computed(() => avatarColor(props.name))
</script>

<template>
  <div
    class="avatar"
    :style="{
      width: size + 'px',
      height: size + 'px',
      fontSize: Math.floor(size * 0.45) + 'px',
      background: bg,
    }"
  >
    {{ initial }}
  </div>
</template>

<style scoped>
  .avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: #fff;
    font-weight: 600;
    flex-shrink: 0;
    user-select: none;
  }
</style>
