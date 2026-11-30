<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    page: { type: Number, required: true },
    total: { type: Number, required: true },
    pageSize: { type: Number, default: 10 },
  })
  const emit = defineEmits(['change'])

  const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))

  function go(p) {
    if (p >= 1 && p <= totalPages.value && p !== props.page) {
      emit('change', p)
    }
  }
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="分页">
    <button class="btn btn-outline" :disabled="page <= 1" @click="go(page - 1)">上一页</button>
    <span class="page-info">{{ page }} / {{ totalPages }}</span>
    <button class="btn btn-outline" :disabled="page >= totalPages" @click="go(page + 1)">
      下一页
    </button>
  </nav>
</template>

<style scoped>
  .pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-top: 24px;
  }

  .page-info {
    font-size: 14px;
    color: var(--color-text-secondary);
  }
</style>
