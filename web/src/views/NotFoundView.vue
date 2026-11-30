<script setup>
  // 404 兜底页：任何未匹配路由都会落到这里
</script>

<template>
  <div class="container not-found">
    <h1>404</h1>
    <p>页面不存在或已被删除</p>
    <RouterLink to="/articles" class="btn btn-primary">回到首页</RouterLink>
  </div>
</template>

<style scoped>
  .not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 80px 16px;
    color: var(--color-text-secondary);
  }

  h1 {
    margin: 0;
    font-size: 56px;
    color: var(--color-primary);
  }
</style>
