import { HTTP_SETTING } from '@/settings'
import axios from 'axios'

export const rawService = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: HTTP_SETTING.TIMEOUT,
})
