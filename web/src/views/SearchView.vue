<script setup>
  import { ref, watch, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { getArticles } from '@/api/articles'
  import { normalizeArticle } from '@/utils/format'
  import { toast } from '@/composables/useToast'
  import ArticleCard from '@/components/ArticleCard.vue'

  /**
   * 搜索页：后端暂无搜索接口，拉取全量后客户端按标题/正文匹配。
   * 后续后端提供搜索接口后可平滑替换此实现。
   */
  const route = useRoute()
  const results = ref([])
  const isLoading = ref(false)
  const keyword = ref('')

  async function doSearch(q) {
    if (!q) {
      results.value = []
      return
    }
    isLoading.value = true
    try {
      // 最多拉取 5 页做客户端过滤
      let all = []
      for (let page = 1; page <= 5; page++) {
        const res = await getArticles({ page, pageSize: 100 })
        all.push(...(res.data || []))
        if (!res.data || res.data.length < 100) break
      }
      const lower = q.toLowerCase()
      results.value = all
        .map(normalizeArticle)
        .filter(
          (a) => a.title.toLowerCase().includes(lower) || a.content.toLowerCase().includes(lower),
        )
    } catch (err) {
      toast.error(err.message || '搜索失败')
    } finally {
      isLoading.value = false
    }
  }

  /** 监听路由 query 变化（在搜索页继续搜索时触发） */
  watch(
    () => route.query.q,
    (q) => {
      keyword.value = q || ''
      doSearch(keyword.value)
    },
    { immediate: true },
  )
</script>

<template>
  <div class="container search-page">
    <h3 class="title">搜索“{{ keyword }}”的结果（{{ results.length }}）</h3>

    <div v-if="isLoading" class="state-block">
      <div class="spinner"></div>
    </div>

    <div v-else-if="results.length === 0" class="card empty-card">
      <p>没有找到相关文章，换个关键词试试</p>
      <RouterLink to="/articles" class="btn btn-outline">返回首页</RouterLink>
    </div>

    <div v-else class="feed">
      <ArticleCard v-for="a in results" :key="a.id" :article="a" />
    </div>
  </div>
</template>

<style scoped>
  .search-page {
    max-width: 860px;
  }

  .title {
    margin: 0 0 16px;
    font-size: 17px;
  }

  .empty-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 50px 0;
    color: var(--color-text-secondary);
  }

  .feed {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
</style>
