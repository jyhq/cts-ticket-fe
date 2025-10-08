import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { AppRoutes, BasicRoutes, getRouter } from '@/router'

import { ERROR_CODES, STORE_KEYS } from '@/const'
import { HTTP_SETTING } from '@/settings'
import { getUniqueId } from './str'
import type { FileResponse, JsonResponse } from '@/types/response'
import { storeActions, useUserStore } from '@/stores'
import { sessionCache } from '@/stores/cache'

function getDownFilename(response: AxiosResponse) {
  const value = response.headers['content-disposition']
  if (!value) return ''

  const contentDisposition: string[] = value.split(';')
  const filenameArr: string[] = contentDisposition.filter((item) =>
    item.trim().startsWith('filename'),
  )
  let filename = ''
  if (filenameArr.length > 0) {
    const temp = filenameArr[0].split('=')
    if (temp[1].startsWith("utf-8''")) {
      temp[1] = temp[1].substring(7)
    }
    filename = temp[1]
  }
  filename = filename.replace(new RegExp('"', 'g'), '')

  const contentType = response.headers['content-type']
  const match = contentType.match(/\/(\w+)/)
  const fileExtension = match ? match[1] : 'unknown'
  if (!filename) {
    filename = `${getUniqueId()}.${fileExtension}`
  }
  return filename.trim()
}

interface MyInternalAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

interface CustomAxiosInstance extends AxiosInstance {
  upload: (url: string, file: File, config?: AxiosRequestConfig) => Promise<unknown>
}

const rawService: AxiosInstance = axios.create({
  // baseURL: import.meta.env.VITE_BACKEND_BASE_URL,
  timeout: HTTP_SETTING.TIMEOUT,
})

const generalService: CustomAxiosInstance = axios.create({
  // baseURL: import.meta.env.VITE_BACKEND_BASE_URL,
  timeout: HTTP_SETTING.TIMEOUT,
  headers: HTTP_SETTING.DEFAULT_HEADERS,
}) as CustomAxiosInstance

generalService.upload = function <T = unknown>(
  url: string,
  file: File,
  config?: AxiosRequestConfig,
): Promise<T> {
  const formData = new FormData()
  formData.append('file', file)
  return rawService.post(url, formData, {
    ...config,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

generalService.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = sessionCache.get<string>(STORE_KEYS.ACCESS_TOKEN)
    console.debug('request', config.url, config.method, config.data, token)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

generalService.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.config.responseType === 'blob') {
      const data = { file: response.data, filename: '' } as FileResponse
      const filename = getDownFilename(response)
      if (filename) {
        data.filename = filename
      }
      response.data = data
      // todo filename
    } else {
      const data = response.data as JsonResponse
      if (data.code !== ERROR_CODES.SUCCESS) {
        console.debug('error', data)
      }
    }
    return response
  },
  async (error: AxiosError) => {
    const router = getRouter()
    const userStore = useUserStore()
    const originalRequest = error.config as MyInternalAxiosRequestConfig

    switch (error.response?.status) {
      case ERROR_CODES.FORBIDDEN:
        router.push(BasicRoutes.forbidden)
        break
      case ERROR_CODES.NOT_FOUND:
        router.push(AppRoutes.notFound)
        break
      case ERROR_CODES.INTERNAL_SERVER_ERROR:
        router.push(AppRoutes.error)
        break
      case ERROR_CODES.UNAUTHORIZED:
        if (!originalRequest._retry) {
          originalRequest._retry = true

          try {
            const accessToken = await userStore.getAccessToken()
            originalRequest.headers.Authorization = `Bearer ${accessToken}`
            return rawService(originalRequest)
          } catch (refreshError) {
            storeActions.logout()
            return Promise.reject(refreshError)
          }
        } else {
          storeActions.logout()
          break
        }
    }
    console.debug('error', error)
    return Promise.reject(error)
  },
)

export { rawService, generalService }
