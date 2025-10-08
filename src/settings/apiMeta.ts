import { storeActions } from '@/stores'
import type {
  JsonResponse,
  LoginResponse,
  RoleInfoResponse,
  TicketCreateResponse,
  TicketListResponse,
  UserInfoResponse,
  UserListResponse,
} from '@/types/response'
import { rawService, generalService } from '@/utils/requests'
import { sleep } from '@/utils/time'

interface ApiMeta<P = unknown, S = unknown> {
  name: string
  path: string
  method: 'get' | 'post' | 'put' | 'delete'
  mockDelay?: number
  params: P
  successData: S
  errorData?: JsonResponse
}

class Apis {
  static readonly login: ApiMeta<LoginParams, LoginResponse> = {
    name: 'login',
    path: '/api/user/login',
    method: 'post',
    mockDelay: 3,
    params: {
      email: 'admin',
      password: 'admin@123456',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        token: '123456',
        // refreshToken: '123456',
      },
    },
  }

  static readonly refreshToken: ApiMeta<RefreshTokenParams, LoginResponse> = {
    name: 'login',
    path: '/login',
    method: 'post',
    mockDelay: 3,
    params: {
      refreshToken: '123456',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        token: '123456',
        // refreshToken: '123456',
      },
    },
  }

  static readonly register: ApiMeta<UserRegisterParams, LoginResponse> = {
    name: 'register',
    path: '/api/user/register',
    method: 'post',
    params: {
      email: 'admin',
      password: '123456',
      role: 'user',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        token: '123456',
      },
    },
  }

  static readonly logout: ApiMeta<LogoutParams, JsonResponse> = {
    name: 'logout',
    path: '/logout',
    method: 'post',
    params: {
      email: 'admin',
    },
    successData: {
      code: 0,
      message: 'success',
      data: null,
    },
  }

  static readonly userDelete: ApiMeta<LogoutParams, JsonResponse> = {
    name: 'userDelete',
    path: '/api/user/{email}',
    method: 'delete',
    params: {
      email: 'admin',
    },
    successData: {
      code: 0,
      message: 'success',
      data: 1,
    },
  }

  static readonly userUpdate: ApiMeta<UserUpdateParams, JsonResponse> = {
    name: 'userUpdate',
    path: '/api/user/',
    method: 'put',
    params: {
      email: 'admin',
      role: 'user',
      deleted: false,
    },
    successData: {
      code: 0,
      message: 'success',
      data: 1,
    },
  }

  static readonly userinfo: ApiMeta<LogoutParams, UserInfoResponse> = {
    name: 'userinfo',
    path: '/api/user/{email}',
    method: 'get',
    params: {
      email: 'admin',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        email: 'admin',
        avatar: 'https://avatars.githubusercontent.com/u/0',
        deleted: false,
        role: 'user',
      },
    },
  }

  static readonly userList: ApiMeta<null, UserListResponse> = {
    name: 'userList',
    path: '/api/user/list',
    method: 'get',
    params: null,
    successData: {
      code: 0,
      message: 'success',
      data: [
        {
          email: 'a@test.com',
          avatar: 'https://avatars.githubusercontent.com/u/0',
          deleted: false,
          role: 'admin',
        },
        {
          email: 'b@test.com',
          avatar: 'https://avatars.githubusercontent.com/u/0',
          deleted: true,
          role: 'admin',
        },
      ],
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
        insidePermissions: ['userManagement', 'roleManagement', 'permissionManagement'],
        outsidePermissions: [],
      },
    },
  }

  static readonly createTicket: ApiMeta<CreateTicketParams, TicketCreateResponse> = {
    name: 'create',
    path: '/api/ticket/create',
    method: 'post',
    params: {
      price: 100,
      goods_link: 'https://www.baidu.com',
      notes: 'notes',
    },
    successData: {
      code: 0,
      message: 'success',
      data: {
        ticket_id: '123456',
      },
    },
  }

  static readonly ticketUpdate: ApiMeta<TicketUpdateParams, JsonResponse> = {
    name: 'ticketUpdate',
    path: '/api/ticket/',
    method: 'put',
    params: {
      ticket_id: '123456',
      price: 100,
      goods_link: 'https://www.baidu.com',
      notes: 'notes',
      status: 'approved',
    },
    successData: {
      code: 0,
      message: 'success',
      data: 1,
    },
  }

  static readonly ticketList: ApiMeta<null, TicketListResponse> = {
    name: 'ticketList',
    path: '/api/ticket/list',
    method: 'get',
    params: null,
    successData: {
      code: 0,
      message: 'success',
      data: [
        {
          ticket_id: '123456',
          creator: 'admin',
          price: 100,
          goods_link: 'https://www.baidu.com',
          notes: 'notes',
          created_at: '2023-01-01',
          updated_at: '2023-01-01',
          status: 'pending',
        },
      ],
    },
  }

  static readonly error: JsonResponse = {
    code: 500,
    message: 'error',
    data: {},
  }

  static async useMockApi<P, S>(
    api: ApiMeta<P, S>,
    params: P,
    raw: boolean = false,
  ): Promise<S | JsonResponse> {
    let res: S | JsonResponse
    if (import.meta.env.DEV && import.meta.env.VITE_APP_ENV === 'dev') {
      console.debug('use mock api: ', api.name, params)
      if (JSON.stringify(api.params) === JSON.stringify(params)) {
        await sleep(api.mockDelay || 1)
        res = api.successData
      } else {
        res = api.errorData || Apis.error
      }
    } else {
      let finalPath = api.path
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          finalPath = finalPath.replace(`{${key}}`, String(value))
        })
      }
      console.debug('use real api: ', finalPath, params)
      if (raw) {
        if (api.method === 'get' || api.method === 'delete') {
          res = (await rawService[api.method](finalPath, {})).data
        } else {
          res = (await rawService[api.method](finalPath, params)).data
        }
      } else {
        if (api.method === 'get' || api.method === 'delete') {
          res = (await generalService[api.method](finalPath, {})).data
        } else {
          res = (await generalService[api.method](finalPath, params)).data
        }
      }
    }
    console.debug('res: ', res)
    const jsonResponse = res as JsonResponse
    if (jsonResponse.code > 401000 && jsonResponse.code < 401999) {
      storeActions.logout()
      throw new Error(jsonResponse.message || 'unknown error')
    } else if (jsonResponse.code !== 0) {
      throw new Error(jsonResponse.message || 'unknown error')
    }
    return res
  }
}

export { Apis }
