<script setup>
  import { ref, reactive, computed } from 'vue'
  import { excerpt } from '@/utils/format'

  // 通用文章编辑器：新建与编辑共用
  const props = defineProps({
    Title: { type: String, default: '' },
    Content: { type: String, default: '' },
    submitting: { type: Boolean, default: false },
    submitText: { type: String, default: '发布文章' },
  })
  const emit = defineEmits(['update:title', 'update:content', 'submit', 'cancel'])

  const title = computed({
    get: () => props.Title,
    set: (v) => emit('update:title', v),
  })
  const content = computed({
    get: () => props.Content,
    set: (v) => emit('update:content', v),
  })

  const errors = reactive({ title: '', content: '' })
  const textareaRef = ref(null)

  /** 校验规则与后端一致：标题必填且不超过 100 字，内容必填 */
  function validate() {
    const t = title.value.trim()
    errors.title = ''
    if (!t) errors.title = '请输入标题'
    else if (t.length > 100) errors.title = '标题不能超过 100 字'
    errors.content = content.value.trim() ? '' : '请输入内容'
    return !errors.title && !errors.content
  }

  function onSubmit() {
    if (props.submitting || !validate()) return
    emit('submit')
  }

  /**
   * 在光标/选区处插入 Markdown 语法：
   * 若有选中文字则包裹，否则插入占位语法。
   */
  function insert(before, after = '') {
    const el = textareaRef.value
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    const sel = content.value.slice(start, end)
    content.value = content.value.slice(0, start) + before + sel + after + content.value.slice(end)
    // 恢复光标到选中文字之后
    requestAnimationFrame(() => {
      el.focus()
      const pos = start + before.length + sel.length
      el.setSelectionRange(pos, pos)
    })
  }

  /** 工具栏配置：与 insert() 的前/后包裹串对应 */
  const tools = [
    { label: 'B', title: '加粗', before: '**', after: '**' },
    { label: 'I', title: '斜体', before: '*', after: '*' },
    { label: 'H', title: '标题', before: '\n# ' },
    { label: '"', title: '引用', before: '\n> ' },
    { label: '<>', title: '代码', before: '`', after: '`' },
    { label: '≡', title: '列表', before: '\n- ' },
    { label: '🔗', title: '链接', before: '[', after: '](https://)' },
  ]

  /** 右侧栏自动摘要预览 */
  const preview = computed(() => excerpt(content.value, 60) || '输入正文后自动生成摘要…')
</script>

<template>
  <div class="editor-layout">
    <!-- 主编辑区 -->
    <form class="card editor-main" @submit.prevent="onSubmit">
      <input
        v-model="title"
        class="title-input"
        :class="{ 'is-invalid': errors.title }"
        type="text"
        placeholder="请输入文章标题（最多 100 字）"
        maxlength="100"
      />
      <p v-if="errors.title" class="field-error">{{ errors.title }}</p>

      <!-- 工具栏 -->
      <div class="toolbar">
        <button
          v-for="t in tools"
          :key="t.label"
          type="button"
          class="tool-btn"
          :title="t.title"
          @click="insert(t.before, t.after)"
        >
          {{ t.label }}
        </button>
      </div>

      <textarea
        ref="textareaRef"
        v-model="content"
        class="content-input"
        :class="{ 'is-invalid': errors.content }"
        placeholder="开始创作正文…支持 Markdown 语法"
      ></textarea>
      <p v-if="errors.content" class="field-error">{{ errors.content }}</p>

      <div class="btn-row">
        <button class="btn btn-primary" type="submit" :disabled="submitting">
          {{ submitting ? '提交中…' : submitText }}
        </button>
        <button class="btn btn-outline" type="button" @click="emit('cancel')">取消</button>
      </div>
    </form>

    <!-- 右侧发布辅助栏 -->
    <aside class="editor-aside">
      <div class="card aside-card">
        <h4>发布设置</h4>
        <p class="aside-label">文章摘要</p>
        <p class="summary-preview">{{ preview }}</p>
        <p class="aside-label">字数统计</p>
        <p class="word-count">{{ content.length }} 字</p>
      </div>
    </aside>
  </div>
</template>

<style scoped>
  .editor-layout {
    display: grid;
    grid-template-columns: 1fr 260px;
    gap: 16px;
  }

  .editor-main {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .title-input {
    border: none;
    outline: none;
    font-size: 22px;
    font-weight: 700;
    padding: 8px 0;
    border-bottom: 1px solid var(--color-border);
  }

  .title-input.is-invalid {
    border-bottom-color: #ff4d4f;
  }

  .toolbar {
    display: flex;
    gap: 6px;
    padding: 6px;
    background: var(--color-tag-bg);
    border-radius: 4px;
  }

  .tool-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 4px;
    background: transparent;
    font-size: 14px;
    cursor: pointer;
    color: var(--color-text);
  }

  .tool-btn:hover {
    background: #fff;
    color: var(--color-primary);
  }

  .content-input {
    min-height: 420px;
    border: none;
    outline: none;
    resize: vertical;
    font-size: 15px;
    line-height: 1.8;
  }

  .content-input.is-invalid {
    box-shadow: inset 0 0 0 1px #ff4d4f;
  }

  .btn-row {
    display: flex;
    gap: 12px;
  }

  .aside-card {
    padding: 16px;
    position: sticky;
    top: calc(var(--header-height) + 16px);
  }

  .aside-card h4 {
    margin: 0 0 14px;
    font-size: 15px;
  }

  .aside-label {
    margin: 10px 0 4px;
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  .summary-preview {
    margin: 0;
    font-size: 13px;
    color: var(--color-text);
    background: var(--color-tag-bg);
    padding: 10px;
    border-radius: 4px;
    word-break: break-all;
  }

  .word-count {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }

  @media (max-width: 900px) {
    .editor-layout {
      grid-template-columns: 1fr;
    }

    .editor-aside {
      display: none;
    }
  }
</style>
