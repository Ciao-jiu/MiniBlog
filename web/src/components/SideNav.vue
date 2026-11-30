<script setup>
  import { ref } from 'vue'
  import { toast } from '@/composables/useToast'

  const emit = defineEmits(['change'])

  /**
   * 左侧频道栏（客户端筛选模拟，后端暂无分类/关注接口）
   * sort: 'latest' 最新 | 'hot' 推荐（按模拟阅读量排序）
   */
  const active = ref('latest')

  const channels = [
    { key: 'latest', label: '最新', icon: '🕐' },
    { key: 'hot', label: '推荐', icon: '🔥' },
  ]

  function select(key) {
    active.value = key
    emit('change', key)
  }

  function comingSoon() {
    toast.info('该功能暂未开放，敬请期待')
  }
</script>

<template>
  <aside class="side-nav">
    <div
      v-for="c in channels"
      :key="c.key"
      class="nav-item"
      :class="{ active: active === c.key }"
      @click="select(c.key)"
    >
      <span class="icon">{{ c.icon }}</span>{{ c.label }}
    </div>
    <div class="divider"></div>
    <div class="nav-item muted" @click="comingSoon"><span class="icon">⭐</span>关注</div>
    <div class="nav-item muted" @click="comingSoon"><span class="icon">🏷️</span>标签</div>
  </aside>
</template>

<style scoped>
  .side-nav {
    position: sticky;
    top: calc(var(--header-height) + 16px);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    font-size: 14px;
    border-radius: 6px;
    cursor: pointer;
    color: var(--color-text);
    transition: background-color 0.15s;
    user-select: none;
  }

  .nav-item:hover {
    background: #fff;
  }

  .nav-item.active {
    background: #fff;
    color: var(--color-primary);
    font-weight: 600;
  }

  .nav-item.muted {
    color: var(--color-text-secondary);
  }

  .icon {
    font-size: 16px;
  }

  .divider {
    height: 1px;
    background: var(--color-border);
    margin: 8px 14px;
  }
</style>
