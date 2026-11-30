<script setup>
  import { ref, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { getArticleById, updateArticle } from '@/api/articles'
  import { normalizeArticle } from '@/utils/format'
  import { useUserStore } from '@/stores/user'
  import { toast } from '@/composables/useToast'
  import ArticleEditor from '@/components/ArticleEditor.vue'

  const route = useRoute()
  const router = useRouter()
  const userStore = useUserStore()

  const articleId = route.params.id
  const title = ref('')
  const content = ref('')
  const isLoading = ref(true)
  const submitting = ref(false)

  onMounted(async () => {
    try {
      const res = await getArticleById(articleId)
      const article = normalizeArticle(res)
      // 前端兜底：非作者无权编辑（后端也会再次校验）
      if (article.userId !== userStore.userId) {
        toast.error('无权编辑他人文章')
        router.replace(`/articles/${articleId}`)
        return
      }
      title.value = article.title
      content.value = article.content
    } catch (err) {
      toast.error(err.message || '获取文章失败')
      router.replace('/articles')
    } finally {
      isLoading.value = false
    }
  })

  async function onSubmit() {
    submitting.value = true
    try {
      await updateArticle(articleId, {
        title: title.value.trim(),
        content: content.value,
      })
      toast.success('修改成功')
      router.replace(`/articles/${articleId}`)
    } catch (err) {
      toast.error(err.message || '修改失败')
    } finally {
      submitting.value = false
    }
  }
</script>

<template>
  <div class="container">
    <div v-if="isLoading" class="state-block">
      <div class="spinner"></div>
    </div>
    <ArticleEditor
      v-else
      v-model:title="title"
      v-model:content="content"
      :submitting="submitting"
      submit-text="保存修改"
      @submit="onSubmit"
      @cancel="router.back()"
    />
  </div>
</template>
