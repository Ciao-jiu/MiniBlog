<script setup>
  import { ref, computed, onMounted } from 'vue'
  import { getArticles } from '@/api/articles'
  import { normalizeArticle, excerpt, formatDate, mockStats, formatCount } from '@/utils/format'
  import { useUserStore } from '@/stores/user'
  import AppAvatar from '@/components/AppAvatar.vue'

  /**
   * 「墨屿」品牌主页：品牌展示 + 平台数据 + 精选内容预览 + 理念板块
   * 精选文章基于真实接口数据，按模拟阅读量取前 6 篇。
   */
  const userStore = useUserStore()
  const featured = ref([])
  const totalArticles = ref(0)
  const isLoading = ref(true)

  onMounted(async () => {
    try {
      const res = await getArticles({ page: 1, pageSize: 100 })
      const all = (res.data || []).map(normalizeArticle)
      totalArticles.value = res.total || all.length
      // 精选：按模拟阅读量排序取前 6
      featured.value = [...all]
        .sort((a, b) => mockStats(b.id).views - mockStats(a.id).views)
        .slice(0, 6)
    } catch {
      // 数据加载失败不阻塞品牌展示
    } finally {
      isLoading.value = false
    }
  })

  /** 平台数据：文章数取真实值，作者与访问量基于数据推导（占位） */
  const stats = computed(() => {
    const totalViews = featured.value.reduce((sum, a) => sum + mockStats(a.id).views, 0)
    return [
      { num: formatCount(totalArticles.value), label: '优质文章' },
      {
        num: formatCount(new Set(featured.value.map((a) => a.userId)).size),
        label: '创作者',
      },
      { num: formatCount(totalViews), label: '累计阅读' },
      { num: '99.9%', label: '服务可用性' },
    ]
  })

  const features = [
    {
      icon: '✒️',
      title: '沉浸写作',
      desc: '极简编辑器与 Markdown 支持，让灵感不被打断，落笔即成篇章。',
    },
    {
      icon: '🏔️',
      title: '内容沉淀',
      desc: '每一篇文字都被郑重安放，随时回溯、修订，沉淀为思想的岛屿。',
    },
    {
      icon: '🌊',
      title: '同频共鸣',
      desc: '热门榜单与精选推荐，让好内容被看见，与同频的灵魂相遇。',
    },
  ]
</script>

<template>
  <div class="landing">
    <!-- ===== 品牌 Hero ===== -->
    <section class="hero">
      <div class="hero-inner">
        <p class="hero-eyebrow">DEVINK · 开发者内容社区</p>
        <h1 class="hero-title">以简驭繁<span class="hero-dot">，</span>落笔成言</h1>
        <p class="hero-slogan">
          简言相信，每一篇文字都值得被郑重书写。在这里记录思考、沉淀见解，
          写出干净而有力的技术文章。
        </p>
        <div class="hero-actions">
          <RouterLink v-if="userStore.isLoggedIn" to="/articles/create" class="btn-primary-hero">
            开始创作 →
          </RouterLink>
          <RouterLink v-else to="/register" class="btn-primary-hero"> 加入简言 → </RouterLink>
          <RouterLink to="/articles" class="btn-ghost-hero">浏览文章</RouterLink>
        </div>
      </div>
      <!-- 装饰性光斑 -->
      <div class="glow glow-a"></div>
      <div class="glow glow-b"></div>
    </section>

    <!-- ===== 平台数据 ===== -->
    <section class="stats-strip">
      <div v-for="s in stats" :key="s.label" class="stat-cell">
        <p class="stat-num">{{ s.num }}</p>
        <p class="stat-label">{{ s.label }}</p>
      </div>
    </section>

    <!-- ===== 精选内容预览 ===== -->
    <section class="section">
      <div class="section-head">
        <h2 class="section-title">精选内容</h2>
        <RouterLink to="/articles" class="section-more">查看全部 →</RouterLink>
      </div>

      <div v-if="isLoading" class="state-block">
        <div class="spinner"></div>
      </div>

      <div v-else-if="featured.length === 0" class="empty-tip">
        <p>内容岛屿正在等待第一位创作者落笔</p>
        <RouterLink to="/articles/create" class="btn btn-primary">写下第一篇</RouterLink>
      </div>

      <div v-else class="featured-grid">
        <RouterLink
          v-for="a in featured"
          :key="a.id"
          :to="`/articles/${a.id}`"
          class="featured-card"
        >
          <div class="featured-body">
            <h3 class="featured-title">{{ a.title }}</h3>
            <p class="featured-summary">{{ excerpt(a.content, 80) }}</p>
          </div>
          <div class="featured-foot">
            <div class="featured-author">
              <AppAvatar :name="a.author" :size="24" />
              <span>{{ a.author }}</span>
            </div>
            <div class="featured-meta">
              <span>{{ formatDate(a.createdAt).slice(0, 10) }}</span>
              <span>👁 {{ formatCount(mockStats(a.id).views) }}</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- ===== 品牌理念 ===== -->
    <section class="section features">
      <h2 class="section-title center">为什么开发者选择简言</h2>
      <div class="features-grid">
        <div v-for="f in features" :key="f.title" class="feature-card">
          <span class="feature-icon">{{ f.icon }}</span>
          <h3 class="feature-title">{{ f.title }}</h3>
          <p class="feature-desc">{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- ===== 页脚 ===== -->
    <footer class="footer">
      <p class="footer-brand">简 言</p>
      <p class="footer-slogan">以简驭繁 · 落笔成言</p>
      <p class="footer-copy">© 2026 简言 DevInk · 让创作成为一种生活方式</p>
    </footer>
  </div>
</template>

<style scoped>
  /* ===== Hero ===== */
  .hero {
    position: relative;
    overflow: hidden;
    background: linear-gradient(160deg, #1a1d26 0%, #23283a 55%, #2b2f42 100%);
    color: #fff;
    padding: 110px 24px 90px;
    text-align: center;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    max-width: 720px;
    margin: 0 auto;
  }

  .hero-eyebrow {
    margin: 0 0 18px;
    font-size: 13px;
    letter-spacing: 6px;
    color: rgba(255, 255, 255, 0.45);
  }

  .hero-title {
    margin: 0;
    font-size: clamp(34px, 6vw, 56px);
    font-weight: 800;
    letter-spacing: 2px;
    line-height: 1.3;
    /* 主色渐变文字，提升品牌质感 */
    background: linear-gradient(90deg, #fff 30%, #c3d0ff 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .hero-dot {
    color: var(--color-primary);
    -webkit-text-fill-color: var(--color-primary);
  }

  .hero-slogan {
    margin: 22px auto 0;
    max-width: 560px;
    font-size: 16px;
    line-height: 2;
    color: rgba(255, 255, 255, 0.65);
  }

  .hero-actions {
    margin-top: 36px;
    display: flex;
    justify-content: center;
    gap: 14px;
    flex-wrap: wrap;
  }

  .btn-primary-hero {
    padding: 12px 32px;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
    background: var(--color-primary);
    border-radius: 24px;
    transition:
      transform 0.2s,
      box-shadow 0.2s;
  }

  .btn-primary-hero:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(76, 110, 245, 0.4);
  }

  .btn-ghost-hero {
    padding: 12px 32px;
    font-size: 15px;
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 24px;
    transition:
      border-color 0.2s,
      background 0.2s;
  }

  .btn-ghost-hero:hover {
    border-color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }

  /* 装饰光斑 */
  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.35;
  }

  .glow-a {
    width: 420px;
    height: 420px;
    background: var(--color-primary);
    top: -140px;
    right: -80px;
  }

  .glow-b {
    width: 320px;
    height: 320px;
    background: #5a7bff;
    bottom: -120px;
    left: -60px;
  }

  /* ===== 数据条 ===== */
  .stats-strip {
    max-width: 900px;
    margin: -36px auto 0;
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(18, 18, 18, 0.08);
    padding: 28px 0;
  }

  .stat-cell {
    text-align: center;
    border-right: 1px solid var(--color-border);
  }

  .stat-cell:last-child {
    border-right: none;
  }

  .stat-num {
    margin: 0;
    font-size: 24px;
    font-weight: 800;
    color: var(--color-primary);
  }

  .stat-label {
    margin: 4px 0 0;
    font-size: 13px;
    color: var(--color-text-secondary);
  }

  /* ===== 通用板块 ===== */
  .section {
    max-width: var(--container-width);
    margin: 0 auto;
    padding: 64px 16px 0;
  }

  .section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .section-title {
    margin: 0;
    font-size: 26px;
    font-weight: 800;
    letter-spacing: 1px;
  }

  .section-title.center {
    text-align: center;
    margin-bottom: 40px;
  }

  .section-more {
    font-size: 14px;
    color: var(--color-primary);
  }

  /* ===== 精选内容 ===== */
  .featured-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .featured-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #fff;
    border-radius: 10px;
    padding: 20px;
    color: inherit;
    box-shadow: var(--shadow);
    transition:
      transform 0.25s,
      box-shadow 0.25s;
  }

  .featured-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(18, 18, 18, 0.12);
  }

  .featured-title {
    margin: 0 0 10px;
    font-size: 17px;
    font-weight: 700;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .featured-card:hover .featured-title {
    color: var(--color-primary);
  }

  .featured-summary {
    margin: 0 0 18px;
    font-size: 13px;
    line-height: 1.8;
    color: var(--color-text-secondary);
  }

  .featured-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid var(--color-border);
    padding-top: 12px;
  }

  .featured-author {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--color-text-secondary);
  }

  .featured-meta {
    display: flex;
    gap: 10px;
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  .empty-tip {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 40px 0;
    color: var(--color-text-secondary);
  }

  /* ===== 理念板块 ===== */
  .features {
    padding-bottom: 72px;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .feature-card {
    background: #fff;
    border-radius: 10px;
    padding: 32px 24px;
    text-align: center;
    box-shadow: var(--shadow);
    transition: transform 0.25s;
  }

  .feature-card:hover {
    transform: translateY(-4px);
  }

  .feature-icon {
    font-size: 36px;
  }

  .feature-title {
    margin: 14px 0 8px;
    font-size: 18px;
  }

  .feature-desc {
    margin: 0;
    font-size: 13px;
    line-height: 1.9;
    color: var(--color-text-secondary);
  }

  /* ===== 页脚 ===== */
  .footer {
    background: #1a1d26;
    color: rgba(255, 255, 255, 0.5);
    text-align: center;
    padding: 48px 16px;
  }

  .footer-brand {
    margin: 0;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: 10px;
    color: #fff;
  }

  .footer-slogan {
    margin: 10px 0 20px;
    font-size: 14px;
    letter-spacing: 4px;
  }

  .footer-copy {
    margin: 0;
    font-size: 12px;
  }

  /* ===== 响应式 ===== */
  @media (max-width: 900px) {
    .featured-grid,
    .features-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .stats-strip {
      margin: -24px 16px 0;
    }
  }

  @media (max-width: 600px) {
    .hero {
      padding: 72px 20px 64px;
    }

    .featured-grid,
    .features-grid {
      grid-template-columns: 1fr;
    }

    .stats-strip {
      grid-template-columns: repeat(2, 1fr);
      gap: 16px 0;
    }

    .stat-cell:nth-child(2n) {
      border-right: none;
    }
  }
</style>
