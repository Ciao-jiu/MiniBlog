<script setup>
  import { ref, reactive } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { useUserStore } from '@/stores/user'
  import { login } from '@/api/auth'
  import { toast } from '@/composables/useToast'

  const router = useRouter()
  const route = useRoute()
  const userStore = useUserStore()

  const username = ref('')
  const password = ref('')
  const errors = reactive({ username: '', password: '' })
  const submitting = ref(false)

  /** 前端基础校验，提前拦截无效请求 */
  function validate() {
    errors.username = username.value.trim() ? '' : '请输入用户名'
    errors.password = password.value ? '' : '请输入密码'
    return !errors.username && !errors.password
  }

  async function handleLogin() {
    if (submitting.value || !validate()) return
    submitting.value = true
    try {
      const res = await login({
        username: username.value.trim(),
        password: password.value,
      })
      userStore.setAuth({ token: res.token, user: res.user })
      toast.success('欢迎回来')
      // 登录成功后跳回拦截前的目标页面，默认文章列表
      router.replace(route.query.redirect || '/articles')
    } catch (err) {
      toast.error(err.message || '登录失败')
    } finally {
      submitting.value = false
    }
  }
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <!-- 左侧品牌面板 -->
      <aside class="brand-panel">
        <p class="brand-eyebrow">DEVINK</p>
        <h1 class="brand-name">简 言</h1>
        <p class="brand-slogan">以简驭繁 · 落笔成言</p>
        <p class="brand-desc">每一篇文字都值得被郑重书写，每一次归来都是与思想的重逢。</p>
        <div class="brand-quote">「在文字里，抵达更远的远方。」</div>
      </aside>

      <!-- 右侧表单 -->
      <form class="auth-form" @submit.prevent="handleLogin">
        <h2 class="form-title">欢迎回来</h2>
        <p class="form-sub">登录简言，继续你的创作之旅</p>

        <label class="form-label" for="username">用户名</label>
        <input
          id="username"
          v-model="username"
          class="form-input"
          :class="{ 'is-invalid': errors.username }"
          type="text"
          placeholder="请输入用户名"
          autocomplete="username"
        />
        <p v-if="errors.username" class="field-error">{{ errors.username }}</p>

        <label class="form-label" for="password">密码</label>
        <input
          id="password"
          v-model="password"
          class="form-input"
          :class="{ 'is-invalid': errors.password }"
          type="password"
          placeholder="请输入密码"
          autocomplete="current-password"
        />
        <p v-if="errors.password" class="field-error">{{ errors.password }}</p>

        <button class="submit-btn" type="submit" :disabled="submitting">
          {{ submitting ? '登录中…' : '登 录' }}
        </button>

        <p class="switch-text">
          还没有账号？
          <RouterLink to="/register">立即注册</RouterLink>
        </p>
      </form>
    </div>
  </div>
</template>

<style scoped>
  .auth-page {
    min-height: calc(100vh - var(--header-height));
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px 16px;
    /* 与品牌页一致的深色渐变背景 */
    background: linear-gradient(160deg, #1a1d26 0%, #262b3d 100%);
  }

  .auth-card {
    display: grid;
    grid-template-columns: 340px 1fr;
    width: min(860px, 100%);
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
  }

  /* ===== 品牌面板 ===== */
  .brand-panel {
    position: relative;
    overflow: hidden;
    padding: 48px 36px;
    color: #fff;
    background: linear-gradient(160deg, #4c6ef5 0%, #3b5bdb 55%, #2b428f 100%);
    display: flex;
    flex-direction: column;
  }

  .brand-panel::after {
    /* 装饰光斑，增强质感 */
    content: '';
    position: absolute;
    width: 260px;
    height: 260px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    filter: blur(60px);
    bottom: -80px;
    right: -60px;
  }

  .brand-eyebrow {
    margin: 0 0 8px;
    font-size: 11px;
    letter-spacing: 5px;
    color: rgba(255, 255, 255, 0.6);
  }

  .brand-name {
    margin: 0;
    font-size: 44px;
    font-weight: 800;
    letter-spacing: 12px;
  }

  .brand-slogan {
    margin: 12px 0 0;
    font-size: 14px;
    letter-spacing: 3px;
    color: rgba(255, 255, 255, 0.85);
  }

  .brand-desc {
    margin: 28px 0 0;
    font-size: 13px;
    line-height: 2;
    color: rgba(255, 255, 255, 0.75);
  }

  .brand-quote {
    margin-top: auto;
    padding-top: 32px;
    font-size: 13px;
    font-style: italic;
    color: rgba(255, 255, 255, 0.6);
    border-top: 1px solid rgba(255, 255, 255, 0.25);
    position: relative;
    z-index: 1;
  }

  /* ===== 表单区 ===== */
  .auth-form {
    padding: 48px 44px;
    display: flex;
    flex-direction: column;
  }

  .form-title {
    margin: 0;
    font-size: 24px;
    font-weight: 800;
  }

  .form-sub {
    margin: 6px 0 28px;
    font-size: 13px;
    color: var(--color-text-secondary);
  }

  .form-label {
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 600;
    color: var(--color-text);
  }

  .form-input {
    margin-bottom: 14px;
  }

  .submit-btn {
    margin-top: 8px;
    padding: 12px;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
    background: var(--color-primary);
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition:
      background 0.2s,
      transform 0.15s,
      box-shadow 0.2s;
  }

  .submit-btn:hover:not(:disabled) {
    background: var(--color-primary-dark);
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(76, 110, 245, 0.35);
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .switch-text {
    margin: 20px 0 0;
    text-align: center;
    font-size: 13px;
    color: var(--color-text-secondary);
  }

  .switch-text a {
    color: var(--color-primary);
    font-weight: 600;
  }

  /* ===== 响应式：移动端隐藏品牌面板 ===== */
  @media (max-width: 720px) {
    .auth-card {
      grid-template-columns: 1fr;
    }

    .brand-panel {
      display: none;
    }

    .auth-form {
      padding: 36px 28px;
    }
  }
</style>
