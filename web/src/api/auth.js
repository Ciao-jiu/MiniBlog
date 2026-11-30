import request from '@/utils/request'

/** 用户注册 */
export function register(data) {
  return request.post('/v1/register', data)
}

/** 用户登录，返回 { token, user: { id, username } } */
export function login(data) {
  return request.post('/v1/login', data)
}
