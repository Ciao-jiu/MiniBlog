<script setup>
  import AppHeader from '@/components/AppHeader.vue'
  import AppToast from '@/components/AppToast.vue'
</script>

<template>
  <!-- 全局骨架：CSDN 风格顶栏 + 路由视图 + 浮动通知 -->
  <AppHeader />
  <main>
    <RouterView />
  </main>
  <AppToast />
</template>
