import request from '@/utils/request'

/** 获取文章列表（分页） */
export function getArticles({ page = 1, pageSize = 10 } = {}) {
  return request.get('/v1/articles', {
    params: { page, page_size: pageSize },
  })
}

/** 获取文章详情 */
export function getArticleById(id) {
  return request.get(`/v1/articles/${id}`)
}

/** 创建文章（需登录） */
export function createArticle(data) {
  return request.post('/v1/articles', data)
}

/** 更新文章（需登录且为作者） */
export function updateArticle(id, data) {
  return request.put(`/v1/articles/${id}`, data)
}

/** 删除文章（需登录且为作者） */
export function deleteArticle(id) {
  return request.delete(`/v1/articles/${id}`)
}
