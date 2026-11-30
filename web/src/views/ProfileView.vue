<script setup>
  import { ref, computed, onMounted } from 'vue'
  import { getArticles, deleteArticle } from '@/api/articles'
  import { normalizeArticle } from '@/utils/format'
  import { useUserStore } from '@/stores/user'
  import { toast } from '@/composables/useToast'
  import UserCard from '@/components/UserCard.vue'
  import ArticleCard from '@/components/ArticleCard.vue'

  /**
   * 个人主页：后端暂无"按作者查询"接口，
   * 这里拉取全量列表后客户端过滤，数据量大时待后端补接口替换。
   */
  const userStore = useUserStore()
  const allArticles = ref([])
  const isLoading = ref(true)

  /** 最多拉取 10 页，防止数据量异常时死循环 */
  async function loadAll() {
    isLoading.value = true
    try {
      let page = 1
      let total = Infinity
      const collected = []
      while (collected.length < total && page <= 10) {
        const res = await getArticles({ page, pageSize: 100 })
        total = res.total || 0
        collected.push(...(res.data || []))
        if (!res.data || res.data.length === 0) break
        page++
      }
      allArticles.value = collected.map(normalizeArticle)
    } catch (err) {
      toast.error(err.message || '加载失败')
    } finally {
      isLoading.value = false
    }
  }

  const myArticles = computed(() => allArticles.value.filter((a) => a.userId === userStore.userId))

  async function onDelete(id) {
    if (!window.confirm('确定要删除这篇文章吗？删除后不可恢复！')) return
    try {
      await deleteArticle(id)
      toast.success('删除成功')
      loadAll()
    } catch (err) {
      toast.error(err.message || '删除失败')
    }
  }

  onMounted(loadAll)
</script>

<template>
  <div class="profile-layout">
    <!-- 左侧个人信息栏 -->
    <aside class="col-side">
      <UserCard :article-count="myArticles.length" />
      <RouterLink to="/articles/create" class="btn btn-primary write-full">✍️ 写新文章</RouterLink>
    </aside>

    <!-- 右侧我的文章列表 -->
    <main class="col-main">
      <h3 class="section-title">我的文章（{{ myArticles.length }}）</h3>

      <div v-if="isLoading" class="state-block">
        <div class="spinner"></div>
      </div>

      <div v-else-if="myArticles.length === 0" class="card empty-card">
        <p>还没有发布过文章</p>
        <RouterLink to="/articles/create" class="btn btn-primary">去发布</RouterLink>
      </div>

      <div v-else class="feed">
        <ArticleCard
          v-for="article in myArticles"
          :key="article.id"
          :article="article"
          @delete="onDelete"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
  .profile-layout {
    max-width: var(--container-width);
    margin: 0 auto;
    padding: 16px;
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    gap: 16px;
    align-items: start;
  }

  .col-side {
    display: flex;
    flex-direction: column;
    gap: 14px;
    position: sticky;
    top: calc(var(--header-height) + 16px);
  }

  .write-full {
    width: 100%;
  }

  .section-title {
    margin: 0 0 14px;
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

  @media (max-width: 768px) {
    .profile-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .col-side {
      position: static;
    }
  }
</style>
