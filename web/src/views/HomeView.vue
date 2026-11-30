<script setup>
  import { ref, computed, onMounted } from 'vue'
  import { getArticles, deleteArticle } from '@/api/articles'
  import { normalizeArticle, mockStats } from '@/utils/format'
  import { toast } from '@/composables/useToast'
  import SideNav from '@/components/SideNav.vue'
  import RightSidebar from '@/components/RightSidebar.vue'
  import ArticleCard from '@/components/ArticleCard.vue'
  import BasePagination from '@/components/BasePagination.vue'

  const PAGE_SIZE = 10

  const articles = ref([])
  const total = ref(0)
  const page = ref(1)
  const isLoading = ref(true)
  const loadError = ref('')
  const sortMode = ref('latest') // latest | hot（客户端排序模拟）

  async function loadArticles() {
    isLoading.value = true
    loadError.value = ''
    try {
      const res = await getArticles({ page: page.value, pageSize: PAGE_SIZE })
      articles.value = (res.data || []).map(normalizeArticle)
      total.value = res.total || 0
    } catch (err) {
      loadError.value = err.message || '获取文章列表失败'
    } finally {
      isLoading.value = false
    }
  }

  /** 左侧频道切换：推荐按模拟阅读量排序，最新保持后端默认排序 */
  const sortedArticles = computed(() => {
    if (sortMode.value === 'hot') {
      return [...articles.value].sort((a, b) => mockStats(b.id).views - mockStats(a.id).views)
    }
    return articles.value
  })

  function onSortChange(mode) {
    sortMode.value = mode
  }

  function onPageChange(p) {
    page.value = p
    loadArticles()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /** 删除文章：删除后若当前页为空且不是第一页，自动回退一页 */
  async function onDelete(id) {
    if (!window.confirm('确定要删除这篇文章吗？删除后不可恢复！')) return
    try {
      await deleteArticle(id)
      toast.success('删除成功')
      if (articles.value.length === 1 && page.value > 1) {
        page.value -= 1
      }
      loadArticles()
    } catch (err) {
      toast.error(err.message || '删除失败')
    }
  }

  onMounted(loadArticles)
</script>

<template>
  <!-- 三栏布局：左频道 / 中信息流 / 右推荐 -->
  <div class="home-layout">
    <SideNav class="col-left" @change="onSortChange" />

    <main class="col-main">
      <div v-if="isLoading" class="state-block">
        <div class="spinner"></div>
        <p>正在加载文章…</p>
      </div>

      <div v-else-if="loadError" class="state-block">
        <p class="error-text">{{ loadError }}</p>
        <button class="btn btn-outline" @click="loadArticles">重新加载</button>
      </div>

      <div v-else-if="articles.length === 0" class="card empty-card">
        <p>暂无文章</p>
        <RouterLink to="/articles/create" class="btn btn-primary">发布第一篇</RouterLink>
      </div>

      <template v-else>
        <div class="feed">
          <ArticleCard
            v-for="article in sortedArticles"
            :key="article.id"
            :article="article"
            @delete="onDelete"
          />
        </div>
        <BasePagination :page="page" :total="total" :page-size="PAGE_SIZE" @change="onPageChange" />
      </template>
    </main>

    <RightSidebar class="col-right" :articles="articles" />
  </div>
</template>

<style scoped>
  .home-layout {
    max-width: var(--container-width);
    margin: 0 auto;
    padding: 16px;
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr) 280px;
    gap: 16px;
    align-items: start;
  }

  .empty-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 60px 0;
    color: var(--color-text-secondary);
  }

  .feed {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* 响应式：逐级隐藏侧栏 */
  @media (max-width: 1024px) {
    .home-layout {
      grid-template-columns: 180px minmax(0, 1fr);
    }

    .col-right {
      display: none;
    }
  }

  @media (max-width: 768px) {
    .home-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .col-left {
      display: none;
    }
  }
</style>
