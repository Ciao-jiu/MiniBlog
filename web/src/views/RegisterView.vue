<script setup>
  import { ref, reactive } from 'vue'
  import { useRouter } from 'vue-router'
  import { register } from '@/api/auth'
  import { toast } from '@/composables/useToast'

  const router = useRouter()

  const username = ref('')
  const password = ref('')
  const confirmPassword = ref('')
  const errors = reactive({ username: '', password: '', confirm: '' })
  const submitting = ref(false)

  /** 前端校验与后端规则保持一致 */
  function validate() {
    errors.username = username.value.trim() ? '' : '请输入用户名'
    errors.password = ''
    if (!password.value) errors.password = '请输入密码'
    else if (password.value.length < 6) errors.password = '密码至少 6 位'
    errors.confirm = confirmPassword.value === password.value ? '' : '两次密码不一致'
    return !errors.username && !errors.email && !errors.password && !errors.confirm
  }

  async function handleRegister() {
    if (submitting.value || !validate()) return
    submitting.value = true
    try {
      await register({
        username: username.value.trim(),
        email: email.value.trim(),
        password: password.value,
      })
      toast.success('注册成功，请登录')
      router.push('/login')
    } catch (err) {
      toast.error(err.message || '注册失败')
    } finally {
      submitting.value = false
    }
  }
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <aside class="brand-panel">
        <p class="brand-eyebrow">DEVINK</p>
        <h1 class="brand-name">简 言</h1>
        <p class="brand-slogan">以简驭繁 · 落笔成言</p>
        <p class="brand-desc">加入简言，让你的文字被世界看见。</p>
        <div class="brand-quote">「落笔极简，言之有物。」</div>
      </aside>

      <form class="auth-form" @submit.prevent="handleRegister">
        <h2 class="form-title">加入简言</h2>
        <p class="form-sub">创建一个账号，开启你的创作之旅</p>

        <label class="form-label" for="username">用户名</label>
        <input
          id="username"
          v-model="username"
          class="form-input"
          :class="{ 'is-invalid': errors.username }"
          type="text"
          placeholder="设置用户名"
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
          placeholder="设置密码（至少 6 位）"
          autocomplete="new-password"
        />
        <p v-if="errors.password" class="field-error">{{ errors.password }}</p>

        <label class="form-label" for="confirm">确认密码</label>
        <input
          id="confirm"
          v-model="confirmPassword"
          class="form-input"
          :class="{ 'is-invalid': errors.confirm }"
          type="password"
          placeholder="再次输入密码"
          autocomplete="new-password"
        />
        <p v-if="errors.confirm" class="field-error">{{ errors.confirm }}</p>

        <button class="submit-btn" type="submit" :disabled="submitting">
          {{ submitting ? '注册中…' : '注 册' }}
        </button>

        <p class="switch-text">
          已有账号？
          <RouterLink to="/login">直接登录</RouterLink>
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

  .auth-form {
    padding: 44px;
    display: flex;
    flex-direction: column;
  }

  .form-title {
    margin: 0;
    font-size: 24px;
    font-weight: 800;
  }

  .form-sub {
    margin: 6px 0 24px;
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
    margin-bottom: 12px;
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
