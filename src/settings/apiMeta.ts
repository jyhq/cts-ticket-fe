import type { JsonResponse, LoginResponse } from '@/types/response'

interface ApiMeta<P = unknown, S = unknown> {
  name: string
  path: string
  method: 'get' | 'post' | 'put' | 'delete'
  params: P
  successData: S
  errorData?: JsonResponse
}

class Apis {
  static readonly login: ApiMeta<LoginParams, LoginResponse> = {
    name: 'login',
    path: '/login',
    method: 'post',
    params: {
      username: 'admin',
      password: 'admin@123456',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        accessToken: '123456',
        refreshToken: '123456',
      },
    },
  }

  static readonly register: ApiMeta<LoginParams, JsonResponse> = {
    name: 'register',
    path: '/register',
    method: 'post',
    params: {
      username: 'admin',
      password: '123456',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {},
    },
  }

  static readonly error: JsonResponse = {
    code: 500,
    message: 'error',
    data: {},
  }
}

export default {
  LOGIN: Apis.login,
  REGISTER: Apis.register,
  ERROR: Apis.error,
}
