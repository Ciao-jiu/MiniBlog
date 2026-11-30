/**
 * 后端 GORM 序列化的字段为 PascalCase（ID / CreatedAt），
 * 自定义字段为 json tag 指定的小写（title / user_id）。
 * 这里统一做归一化，前端只处理一种形态。
 */
export function normalizeArticle(raw) {
  if (!raw) return null
  return {
    id: raw.ID ?? raw.id,
    title: raw.title ?? raw.Title ?? '',
    content: raw.content ?? raw.Content ?? '',
    createdAt: raw.CreatedAt ?? raw.created_at ?? '',
    updatedAt: raw.UpdatedAt ?? raw.updated_at ?? '',
    userId: raw.user_id ?? raw.UserID ?? null,
    author: raw.user?.username ?? raw.User?.Username ?? '未知用户',
  }
}

/** 将 ISO 时间格式化为本地可读字符串 */
export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString('zh-CN', { hour12: false })
}

/** 提取文章摘要：去掉多余空白并截断 */
export function excerpt(text, len = 120) {
  if (!text) return ''
  const plain = text.replace(/\s+/g, ' ').trim()
  return plain.length > len ? plain.slice(0, len) + '…' : plain
}

/**
 * 模拟文章统计数据（阅读量/评论/点赞）。
 * 后端暂未提供统计接口，这里基于文章 id 做确定性伪随机，
 * 保证同一篇文章数据稳定；后续接入真实接口后删除即可。
 */
export function mockStats(id) {
  const seed = ((Number(id) || 0) * 9301 + 49297) % 233280
  const rnd = seed / 233280
  return {
    views: Math.floor(rnd * 9000) + 120,
    comments: Math.floor(rnd * 60),
    likes: Math.floor(rnd * 300) + 5,
  }
}

/** 数字格式化：12000 -> 1.2w，1500 -> 1.5k */
export function formatCount(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + 'w'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
  return String(n)
}

/** 头像调色板：根据用户名取哈希映射到固定色值 */
const AVATAR_COLORS = ['#4c6ef5', '#1890ff', '#42b883', '#722ed1', '#13c2c2', '#eb2f96', '#fa8c16']

export function avatarColor(name = '') {
  let hash = 0
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) | 0
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}
