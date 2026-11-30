<script setup>
  import { computed } from 'vue'
  import { formatDate, excerpt, mockStats, formatCount } from '@/utils/format'
  import { useUserStore } from '@/stores/user'
  import AppAvatar from '@/components/AppAvatar.vue'

  const props = defineProps({
    article: { type: Object, required: true },
  })
  const emit = defineEmits(['delete'])

  const userStore = useUserStore()

  //是否文章作者（用 user_id 判断）
  const isOwner = computed(() => props.article.userId === userStore.userId)
  const stats = computed(() => mockStats(props.article.id))
</script>

<template>
  <article class="card feed-card">
    <div class="head">
      <AppAvatar :name="article.author" :size="36" />
      <div class="meta">
        <p class="author">{{ article.author }}</p>
        <p class="time">{{ formatDate(article.createdAt) }}</p>
      </div>
    </div>

    <RouterLink :to="`/articles/${article.id}`" class="body-link">
      <h3 class="title">{{ article.title }}</h3>
      <p class="summary">{{ excerpt(article.content, 160) }}</p>
    </RouterLink>

    <div class="footer">
      <div class="stats">
        <span class="stat">👁 {{ formatCount(stats.views) }}</span>
        <span class="stat">💬 {{ stats.comments }}</span>
        <span class="stat">👍 {{ formatCount(stats.likes) }}</span>
      </div>
      <div v-if="isOwner" class="actions">
        <RouterLink :to="`/articles/${article.id}/edit`" class="op-link">编辑</RouterLink>
        <button class="op-link danger" @click="emit('delete', article.id)">删除</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
  .feed-card {
    padding: 16px 20px;
    transition: box-shadow 0.2s;
  }

  .feed-card:hover {
    box-shadow: var(--shadow-hover);
  }

  .head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .author {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
  }

  .time {
    margin: 0;
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  .body-link {
    color: inherit;
  }

  .title {
    margin: 0;
    font-size: 17px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .body-link:hover .title {
    color: var(--color-primary);
  }

  .summary {
    margin: 8px 0 0;
    font-size: 13px;
    color: var(--color-text-secondary);
    line-height: 1.7;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 12px;
  }

  .stats {
    display: flex;
    gap: 16px;
  }

  .stat {
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  .actions {
    display: flex;
    gap: 12px;
  }

  .op-link {
    padding: 0;
    font-size: 13px;
    color: var(--color-link);
    background: none;
    border: none;
    cursor: pointer;
  }

  .op-link.danger {
    color: #ff4d4f;
  }
</style>
