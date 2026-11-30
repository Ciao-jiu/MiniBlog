<script setup>
  import { mockStats, formatCount } from '@/utils/format'

  const props = defineProps({
    /** 已归一化的文章数组（取前 5 展示） */
    articles: { type: Array, default: () => [] },
  })

  function viewsOf(id) {
    return formatCount(mockStats(id).views)
  }
</script>

<template>
  <div class="card hot-list">
    <h4 class="hot-title">🔥 热门文章</h4>
    <RouterLink
      v-for="(a, i) in articles.slice(0, 5)"
      :key="a.id"
      :to="`/articles/${a.id}`"
      class="hot-item"
    >
      <span class="rank" :class="{ top: i < 3 }">{{ i + 1 }}</span>
      <span class="title">{{ a.title }}</span>
      <span class="views">{{ viewsOf(a.id) }}</span>
    </RouterLink>
    <p v-if="articles.length === 0" class="empty">暂无内容</p>
  </div>
</template>

<style scoped>
  .hot-list {
    padding: 16px;
  }

  .hot-title {
    margin: 0 0 12px;
    font-size: 15px;
  }

  .hot-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px 0;
    color: var(--color-text);
  }

  .rank {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    border-radius: 4px;
    background: var(--color-tag-bg);
    color: var(--color-text-secondary);
  }

  .rank.top {
    background: var(--color-primary);
    color: #fff;
  }

  .title {
    flex: 1;
    font-size: 13px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .hot-item:hover .title {
    color: var(--color-primary);
  }

  .views {
    font-size: 12px;
    color: var(--color-text-secondary);
    flex-shrink: 0;
  }

  .empty {
    margin: 0;
    font-size: 13px;
    color: var(--color-text-secondary);
    text-align: center;
  }
</style>
