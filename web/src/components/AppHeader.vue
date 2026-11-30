<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUserStore } from '@/stores/user'
  import AppAvatar from '@/components/AppAvatar.vue'

  const router = useRouter()
  const userStore = useUserStore()

  const keyword = ref('')

  /** 头部搜索：跳转搜索页，由该页执行客户端过滤 */
  function onSearch() {
    const q = keyword.value.trim()
    if (!q) return
    router.push({ path: '/search', query: { q } })
    keyword.value = ''
  }

  function handleLogout() {
    userStore.logout()
    router.push('/login')
  }
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <RouterLink to="/" class="logo"
        >简<span class="accent">言</span><span class="logo-en">DevInk</span></RouterLink
      >

      <!-- 频道导航 -->
      <nav class="channels">
        <RouterLink to="/" class="channel" exact-active-class="active">首页</RouterLink>
        <RouterLink to="/articles" class="channel" active-class="active">文章</RouterLink>
        <RouterLink to="/profile" class="channel" active-class="active">我的</RouterLink>
      </nav>

      <!-- 搜索框 -->
      <div class="search-box">
        <input v-model="keyword" type="text" placeholder="搜索文章" @keyup.enter="onSearch" />
        <button class="search-btn" aria-label="搜索" @click="onSearch">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
        </button>
      </div>

      <div class="right-area">
        <template v-if="userStore.isLoggedIn">
          <RouterLink to="/articles/create" class="btn btn-primary write-btn">
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            写文章
          </RouterLink>

          <!-- 头像 + 悬停下拉菜单 -->
          <div class="user-menu">
            <AppAvatar :name="userStore.username" :size="36" class="avatar-trigger" />
            <div class="dropdown">
              <p class="dropdown-name">{{ userStore.username }}</p>
              <RouterLink to="/profile" class="dropdown-item">个人主页</RouterLink>
              <RouterLink to="/articles/create" class="dropdown-item">写文章</RouterLink>
              <button class="dropdown-item" @click="handleLogout">退出登录</button>
            </div>
          </div>
        </template>

        <template v-else>
          <RouterLink to="/login" class="btn btn-outline">登录</RouterLink>
          <RouterLink to="/register" class="btn btn-primary">注册</RouterLink>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    height: var(--header-height);
    background: var(--color-header-bg);
  }

  .header-inner {
    max-width: var(--container-width);
    margin: 0 auto;
    height: 100%;
    padding: 0 16px;
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .logo {
    font-size: 22px;
    font-weight: 800;
    color: #fff;
    flex-shrink: 0;
  }

  .accent {
    color: var(--color-primary);
  }

  .logo-en {
    margin-left: 10px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.45);
  }

  @media (max-width: 768px) {
    .logo-en {
      display: none;
    }
  }

  .channels {
    display: flex;
    gap: 4px;
  }

  .channel {
    padding: 6px 12px;
    color: #c9cdd4;
    font-size: 15px;
    border-radius: 4px;
  }

  .channel:hover {
    color: #fff;
  }

  .channel.active {
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
  }

  .search-box {
    flex: 1;
    max-width: 420px;
    display: flex;
    background: #fff;
    border-radius: 4px;
    overflow: hidden;
    height: 36px;
  }

  .search-box input {
    flex: 1;
    border: none;
    outline: none;
    padding: 0 12px;
    font-size: 14px;
  }

  .search-btn {
    width: 44px;
    border: none;
    background: transparent;
    color: #666;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .search-btn:hover {
    color: var(--color-primary);
  }

  .right-area {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  .write-btn {
    border-radius: 16px;
  }

  /* 悬停下拉 */
  .user-menu {
    position: relative;
  }

  .avatar-trigger {
    cursor: pointer;
  }

  .dropdown {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    width: 150px;
    background: #fff;
    border-radius: 6px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    padding: 8px 0;
    /* 默认隐藏，悬停显示 */
    opacity: 0;
    visibility: hidden;
    transform: translateY(-4px);
    transition: all 0.15s;
  }

  .user-menu:hover .dropdown {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .dropdown-name {
    margin: 0;
    padding: 6px 16px;
    font-size: 14px;
    font-weight: 600;
    color: var(--color-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-bottom: 1px solid var(--color-border);
  }

  .dropdown-item {
    display: block;
    width: 100%;
    padding: 8px 16px;
    font-size: 14px;
    color: var(--color-text);
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
  }

  .dropdown-item:hover {
    background: var(--color-tag-bg);
    color: var(--color-primary);
  }

  /* 登录态按钮适配深色顶栏 */
  .right-area .btn-outline {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.4);
  }

  @media (max-width: 768px) {
    .channels,
    .write-btn {
      display: none;
    }

    .search-box {
      height: 32px;
    }
  }
</style>
