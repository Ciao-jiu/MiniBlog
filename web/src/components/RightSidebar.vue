<script setup>
  import UserCard from '@/components/UserCard.vue'
  import HotList from '@/components/HotList.vue'

  defineProps({
    /** 已归一化文章数组，用于热榜与用户卡统计 */
    articles: { type: Array, default: () => [] },
  })
</script>

<template>
  <!-- 首页右侧栏：个人卡片 + 热榜 + 站点公告 -->
  <aside class="right-sidebar">
    <UserCard :article-count="articles.length" />
    <HotList :articles="articles" />
    <div class="card notice">
      <h4 class="notice-title">📢 站点公告</h4>
      <p class="notice-text">欢迎来到 MiniBlog！分享你的技术笔记与随笔，让创作被更多人看到。</p>
    </div>
  </aside>
</template>

<style scoped>
  .right-sidebar {
    position: sticky;
    top: calc(var(--header-height) + 16px);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .notice {
    padding: 16px;
  }

  .notice-title {
    margin: 0 0 8px;
    font-size: 15px;
  }

  .notice-text {
    margin: 0;
    font-size: 13px;
    color: var(--color-text-secondary);
    line-height: 1.7;
  }
</style>
