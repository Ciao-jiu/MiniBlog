import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('@/views/LandingView.vue'),
      meta: { title: '简言' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { guestOnly: true, title: '登录' },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { guestOnly: true, title: '注册' },
    },
    {
      path: '/articles',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: '首页' },
    },
    {
      path: '/articles/create',
      name: 'article-create',
      component: () => import('@/views/ArticleCreateView.vue'),
      meta: { requiresAuth: true, title: '写文章' },
    },
    {
      path: '/articles/:id(\\d+)',
      name: 'article-detail',
      component: () => import('@/views/ArticleDetailView.vue'),
      meta: { title: '文章详情' },
    },
    {
      path: '/articles/:id(\\d+)/edit',
      name: 'article-edit',
      component: () => import('@/views/ArticleEditView.vue'),
      meta: { requiresAuth: true, title: '编辑文章' },
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true, title: '个人主页' },
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('@/views/SearchView.vue'),
      meta: { title: '搜索' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: '页面不存在' },
    },
  ],
})

// 全局路由守卫
router.beforeEach((to) => {
  const userStore = useUserStore()

  // 需要登录的页面：未登录则重定向到登录页，并记录目标地址
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }

  // 已登录用户访问登录/注册页时直接进入文章页
  if (to.meta.guestOnly && userStore.isLoggedIn) {
    return '/articles'
  }
})

// 动态更新页面标题
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · 简言 DevInk` : '简言 DevInk'
})

export default router
