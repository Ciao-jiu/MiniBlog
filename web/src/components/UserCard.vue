<script setup>
  import { computed } from 'vue'
  import { useUserStore } from '@/stores/user'
  import { mockStats, formatCount } from '@/utils/format'
  import AppAvatar from '@/components/AppAvatar.vue'

  const props = defineProps({
    /** 展示目标用户的文章数（由父级统计） */
    articleCount: { type: Number, default: 0 },
    /** 展示的用户名，默认当前登录用户 */
    name: { type: String, default: '' },
  })

  const userStore = useUserStore()
  const displayName = computed(() => props.name || userStore.username || '游客')

  /** 模拟总阅读量：文章数 × 均值，仅为视觉占位 */
  const totalViews = computed(
    () => props.articleCount * ((mockStats(props.articleCount + 7).views / 3) | 0),
  )
</script>

<template>
  <div class="card user-card">
    <div class="head">
      <AppAvatar :name="displayName" :size="52" />
      <div class="info">
        <p class="name">{{ displayName }}</p>
        <p class="desc">博客作者</p>
      </div>
    </div>
    <div class="stats">
      <div class="stat">
        <span class="num">{{ articleCount }}</span>
        <span class="label">文章</span>
      </div>
      <div class="stat">
        <span class="num">{{ formatCount(totalViews) }}</span>
        <span class="label">总访问</span>
      </div>
      <div class="stat">
        <span class="num">{{ mockStats(articleCount + 1).likes }}</span>
        <span class="label">获赞</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .user-card {
    padding: 20px 16px;
  }

  .head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }

  .name {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .desc {
    margin: 2px 0 0;
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  .stats {
    display: flex;
    border-top: 1px solid var(--color-border);
    padding-top: 14px;
  }

  .stat {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .num {
    font-size: 16px;
    font-weight: 700;
  }

  .label {
    font-size: 12px;
    color: var(--color-text-secondary);
  }
</style>
