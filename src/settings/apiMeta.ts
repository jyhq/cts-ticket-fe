import type {
  JsonResponse,
  LoginResponse,
  RoleInfoResponse,
  UserInfoResponse,
} from '@/types/response'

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

  static readonly logout: ApiMeta<LogoutParams, JsonResponse> = {
    name: 'logout',
    path: '/logout',
    method: 'post',
    params: {
      username: 'admin',
    },
    successData: {
      code: 0,
      message: 'success',
      data: null,
    },
  }

  static readonly userinfo: ApiMeta<LogoutParams, UserInfoResponse> = {
    name: 'userinfo',
    path: '/userinfo',
    method: 'post',
    params: {
      username: 'admin',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        username: 'admin',
        avatar: 'https://avatars.githubusercontent.com/u/0',
        roles: ['admin'],
      },
    },
  }

  static readonly roleInfo: ApiMeta<RoleInfoParams, RoleInfoResponse> = {
    name: 'roleInfo',
    path: '/roleInfo',
    method: 'post',
    params: {
      name: 'admin',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        name: 'admin',
        insidePermissions: ['userManagement'],
        outsidePermissions: [],
      },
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
  LOGOUT: Apis.logout,
  ERROR: Apis.error,
  USERINFO: Apis.userinfo,
  ROLE_INFO: Apis.roleInfo,
}
