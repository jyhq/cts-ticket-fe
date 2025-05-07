import { APIS } from '@/settings'
import { LoginResponseSchema, type JsonResponse, type LoginResponse } from '@/types/response'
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

export const userApi = {
  login,
  refreshToken,
}
