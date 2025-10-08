import { Apis } from '@/settings/apiMeta'
import {
  JsonResponseSchema,
  LoginResponseSchema,
  RoleInfoResponseSchema,
  UserInfoResponseSchema,
  UserListResponseSchema,
  type JsonResponse,
  type LoginResponse,
  type RoleInfoResponse,
  type UserInfoResponse,
  type UserListResponse,
} from '@/types/response'

async function login(params: LoginParams): Promise<LoginResponse> {
  const res = await Apis.useMockApi(Apis.login, params, true)
  return LoginResponseSchema.parse(res)
}

async function refreshToken(params: RefreshTokenParams): Promise<LoginResponse> {
  const res = await Apis.useMockApi(Apis.refreshToken, params, true)
  return LoginResponseSchema.parse(res)
}

async function logout(params: LogoutParams): Promise<JsonResponse> {
  const res = await Apis.useMockApi(Apis.logout, params)
  return JsonResponseSchema.parse(res)
}

async function userRegister(params: UserRegisterParams): Promise<LoginResponse> {
  const res = await Apis.useMockApi(Apis.register, params, true)
  return LoginResponseSchema.parse(res)
}

async function userDelete(params: UserInfoParams): Promise<JsonResponse> {
  const res = await Apis.useMockApi(Apis.userDelete, params)
  return JsonResponseSchema.parse(res)
}

async function userUpdate(params: UserUpdateParams): Promise<JsonResponse> {
  const res = await Apis.useMockApi(Apis.userUpdate, params)
  return JsonResponseSchema.parse(res)
}

async function getUserInfo(params: UserInfoParams): Promise<UserInfoResponse> {
  const res = await Apis.useMockApi(Apis.userinfo, params)
  return UserInfoResponseSchema.parse(res)
}

async function getRoleInfo(params: RoleInfoParams): Promise<RoleInfoResponse> {
  const res = await Apis.useMockApi(Apis.roleInfo, params)
  return RoleInfoResponseSchema.parse(res)
}

async function getList(): Promise<UserListResponse> {
  const res = await Apis.useMockApi(Apis.userList, null)
  return UserListResponseSchema.parse(res)
}

export const userApi = {
  login,
  refreshToken,
  logout,
  userDelete,
  userUpdate,
  getUserInfo,
  getRoleInfo,
  getList,
  userRegister,
}
