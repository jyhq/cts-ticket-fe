import { APIS } from '@/settings'
import {
  JsonResponseSchema,
  LoginResponseSchema,
  RoleInfoResponseSchema,
  UserInfoResponseSchema,
  type JsonResponse,
  type LoginResponse,
  type RoleInfoResponse,
  type UserInfoResponse,
} from '@/types/response'
import { rawService } from '@/utils/rawRequests'
import { sleep } from '@/utils/time'

async function login(params: LoginParams): Promise<LoginResponse> {
  let res = APIS.ERROR
  if (import.meta.env.DEV) {
    await sleep(3)
    if (
      params.username === APIS.LOGIN.params.username &&
      params.password === APIS.LOGIN.params.password
    ) {
      res = APIS.LOGIN.successData
    }
  } else {
    res = (await rawService.post(APIS.LOGIN.path, params)).data
  }
  return LoginResponseSchema.parse(res)
}

async function refreshToken(params: LoginParams): Promise<LoginResponse> {
  return (await rawService.post(APIS.LOGIN.path, params)).data
}

async function logout(params: LogoutParams): Promise<JsonResponse> {
  let res = APIS.ERROR
  if (import.meta.env.DEV) {
    await sleep(3)
    res = APIS.LOGOUT.successData
  } else {
    res = (await rawService.post(APIS.LOGOUT.path, params)).data
  }
  return JsonResponseSchema.parse(res)
}

async function getUserInfo(params: UserInfoParams): Promise<UserInfoResponse> {
  let res = APIS.ERROR
  if (import.meta.env.DEV) {
    await sleep(3)
    res = APIS.USERINFO.successData
  } else {
    res = (await rawService.post(APIS.USERINFO.path, params)).data
  }
  return UserInfoResponseSchema.parse(res)
}

async function getRoleInfo(params: UserInfoParams): Promise<RoleInfoResponse> {
  let res = APIS.ERROR
  if (import.meta.env.DEV) {
    await sleep(3)
    res = APIS.ROLE_INFO.successData
  } else {
    res = (await rawService.post(APIS.ROLE_INFO.path, params)).data
  }
  return RoleInfoResponseSchema.parse(res)
}

export const userApi = {
  login,
  refreshToken,
  logout,
  getUserInfo,
  getRoleInfo,
}
