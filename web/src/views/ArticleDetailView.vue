<script setup>
  import { ref, computed, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { getArticleById, getArticles, deleteArticle } from '@/api/articles'
  import { normalizeArticle, formatDate, mockStats, formatCount } from '@/utils/format'
  import { useUserStore } from '@/stores/user'
  import { toast } from '@/composables/useToast'
  import AppAvatar from '@/components/AppAvatar.vue'
  import HotList from '@/components/HotList.vue'

  const route = useRoute()
  const router = useRouter()
  const userStore = useUserStore()

  const article = ref(null)
  const hotArticles = ref([])
  const isLoading = ref(true)
  const loadError = ref('')

  const isOwner = computed(() => article.value?.userId === userStore.userId)
  const stats = computed(() => mockStats(article.value?.id || 0))

  async function loadArticle(id) {
    isLoading.value = true
    loadError.value = ''
    article.value = null

    try {
      const res = await getArticleById(id)
      article.value = normalizeArticle(res)
    } catch (err) {
      loadError.value = err.message || '获取文章失败'
    } finally {
      isLoading.value = false
    }

    try {
      const res = await getArticles({ page: 1, pageSize: 10 })
      hotArticles.value = (res.data || [])
        .map(normalizeArticle)
        .filter((item) => item.id !== article.value?.id)
    } catch {
      hotArticles.value = []
    }
  }

  watch(
    () => route.params.id,
    (id) => {
      loadArticle(id)
    },
    { immediate: true },
  )

  async function onDelete() {
    if (!window.confirm('确定要删除这篇文章吗？删除后不可恢复！')) return
    try {
      await deleteArticle(article.value.id)
      toast.success('删除成功')
      router.replace('/articles')
    } catch (err) {
      toast.error(err.message || '删除失败')
    }
  }
</script>

<template>
  <div class="detail-layout">
    <main class="col-main">
      <div v-if="isLoading" class="state-block">
        <div class="spinner"></div>
      </div>

      <div v-else-if="loadError" class="state-block">
        <p class="error-text">{{ loadError }}</p>
        <RouterLink to="/articles" class="btn btn-outline">返回首页</RouterLink>
      </div>

      <article v-else class="card detail-card">
        <h1 class="title">{{ article.title }}</h1>

        <div class="meta-row">
          <AppAvatar :name="article.author" :size="36" />
          <div class="meta-text">
            <p class="author">{{ article.author }}</p>
            <p class="sub">
              {{ formatDate(article.createdAt) }}
              <span class="divider">·</span>
              {{ formatCount(stats.views) }} 阅读
              <template v-if="article.updatedAt && article.updatedAt !== article.createdAt">
                <span class="divider">·</span>编辑于
                {{ formatDate(article.updatedAt) }}
              </template>
            </p>
          </div>
          <!-- 作者操作按钮 -->
          <div v-if="isOwner" class="owner-actions">
            <RouterLink :to="`/articles/${article.id}/edit`" class="btn btn-outline"
              >编辑</RouterLink
            >
            <button class="btn btn-danger" @click="onDelete">删除</button>
          </div>
        </div>

        <div class="content">{{ article.content }}</div>

        <div class="footer-stats">
          <span>💬 {{ stats.comments }} 评论</span>
          <span>👍 {{ formatCount(stats.likes) }} 点赞</span>
          <span>👁 {{ formatCount(stats.views) }} 阅读</span>
        </div>

        <div class="back-row">
          <RouterLink to="/articles" class="back-link">← 返回首页</RouterLink>
        </div>
      </article>
    </main>

    <!-- 右侧栏：作者卡片 + 热榜 -->
    <aside v-if="article" class="col-aside">
      <div class="card author-card">
        <div class="author-head">
          <AppAvatar :name="article.author" :size="48" />
          <p class="author-name">{{ article.author }}</p>
        </div>
      </div>
      <HotList :articles="hotArticles" />
    </aside>
  </div>
</template>

<style scoped>
  .detail-layout {
    max-width: 1100px;
    margin: 0 auto;
    padding: 16px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 16px;
    align-items: start;
  }

  .detail-card {
    padding: 28px 32px;
  }

  .title {
    margin: 0 0 16px;
    font-size: 26px;
    line-height: 1.35;
    word-break: break-all;
  }

  .meta-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--color-border);
  }

  .meta-text {
    flex: 1;
    min-width: 0;
  }

  .author {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }

  .sub {
    margin: 2px 0 0;
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  .divider {
    margin: 0 6px;
  }

  .owner-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  .content {
    padding: 20px 0;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.9;
    font-size: 15px;
  }

  .footer-stats {
    display: flex;
    gap: 20px;
    padding: 12px 0;
    border-top: 1px solid var(--color-border);
    font-size: 13px;
    color: var(--color-text-secondary);
  }

  .back-link {
    font-size: 14px;
  }

  .back-row {
    padding-top: 8px;
  }

  .col-aside {
    display: flex;
    flex-direction: column;
    gap: 14px;
    position: sticky;
    top: calc(var(--header-height) + 16px);
  }

  .author-card {
    padding: 20px 16px;
  }

  .author-head {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .author-name {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
  }

  @media (max-width: 900px) {
    .detail-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .col-aside {
      display: none;
    }

    .detail-card {
      padding: 20px;
    }
  }
</style>
