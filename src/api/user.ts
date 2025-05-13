import { Apis } from '@/settings/apiMeta'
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
  let res = Apis.error
  if (import.meta.env.DEV) {
    await sleep(3)
    if (
      params.username === Apis.login.params.username &&
      params.password === Apis.login.params.password
    ) {
      res = Apis.login.successData
    }
  } else {
    res = (await rawService.post(Apis.login.path, params)).data
  }
  return LoginResponseSchema.parse(res)
}

async function refreshToken(params: LoginParams): Promise<LoginResponse> {
  return (await rawService.post(Apis.login.path, params)).data
}

async function logout(params: LogoutParams): Promise<JsonResponse> {
  let res = Apis.error
  if (import.meta.env.DEV) {
    await sleep(3)
    res = Apis.logout.successData
  } else {
    res = (await rawService.post(Apis.logout.path, params)).data
  }
  return JsonResponseSchema.parse(res)
}

async function getUserInfo(params: UserInfoParams): Promise<UserInfoResponse> {
  let res = Apis.error
  if (import.meta.env.DEV) {
    await sleep(1)
    res = Apis.userinfo.successData
  } else {
    res = (await rawService.post(Apis.userinfo.path, params)).data
  }
  return UserInfoResponseSchema.parse(res)
}

async function getRoleInfo(params: RoleInfoParams): Promise<RoleInfoResponse> {
  let res = Apis.error
  if (import.meta.env.DEV) {
    await sleep(1)
    res = Apis.roleInfo.successData
  } else {
    res = (await rawService.post(Apis.roleInfo.path, params)).data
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
