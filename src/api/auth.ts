import { API_PATH } from '@/const'
import { rawService } from '@/utils/rawRequests'

export async function login(params: LoginParams): Promise<LoginResponse> {
  return (await rawService.post(API_PATH.LOGIN, params)).data
}

export async function refreshToken(params: LoginParams): Promise<LoginResponse> {
  return (await rawService.post(API_PATH.LOGIN, params)).data
}
