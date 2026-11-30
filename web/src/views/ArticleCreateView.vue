<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { createArticle } from '@/api/articles'
  import { toast } from '@/composables/useToast'
  import ArticleEditor from '@/components/ArticleEditor.vue'

  const router = useRouter()
  const title = ref('')
  const content = ref('')
  const submitting = ref(false)

  async function onSubmit() {
    submitting.value = true
    try {
      await createArticle({ title: title.value.trim(), content: content.value })
      toast.success('发布成功')
      router.replace('/articles')
    } catch (err) {
      toast.error(err.message || '发布失败')
    } finally {
      submitting.value = false
    }
  }
</script>

<template>
  <div class="container">
    <ArticleEditor
      v-model:title="title"
      v-model:content="content"
      :submitting="submitting"
      submit-text="发布文章"
      @submit="onSubmit"
      @cancel="router.back()"
    />
  </div>
</template>
