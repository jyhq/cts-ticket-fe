import { ProtectedRoutes } from '@/settings/routes'
import { z } from 'zod'

const FileResponseSchema = z.object({
  filename: z.string(),
  file: z.instanceof(Blob),
})

const JsonResponse = <T extends z.ZodTypeAny>(dataSchema: T = z.any() as unknown as T) =>
  z.object({
    code: z.number(),
    message: z.string(),
    data: dataSchema,
  })

const LoginDataSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
})

const UserInfoSchema = z.object({
  username: z.string(),
  avatar: z.string().optional(),
  roles: z.array(z.string()),
})

const RoleInfoSchema = z.object({
  name: z.string(),
  insidePermissions: z.array(z.enum(ProtectedRoutes.getNames())),
  outsidePermissions: z.array(z.string()),
})

const JsonResponseSchema = JsonResponse()
const LoginResponseSchema = JsonResponse(LoginDataSchema)
const UserInfoResponseSchema = JsonResponse(UserInfoSchema)
const RoleInfoResponseSchema = JsonResponse(RoleInfoSchema)

type FileResponse = z.infer<typeof FileResponseSchema>
type JsonResponse<T extends z.ZodTypeAny = z.ZodAny> = z.infer<ReturnType<typeof JsonResponse<T>>>
type LoginResponse = z.infer<typeof LoginResponseSchema>
type LoginData = z.infer<typeof LoginDataSchema>
type UserInfoResponse = z.infer<typeof UserInfoResponseSchema>
type UserInfo = z.infer<typeof UserInfoSchema>
type RoleInfoResponse = z.infer<typeof RoleInfoResponseSchema>
type RoleInfo = z.infer<typeof RoleInfoSchema>

export {
  JsonResponseSchema,
  LoginResponseSchema,
  FileResponseSchema,
  UserInfoResponseSchema,
  RoleInfoResponseSchema,
}
export type {
  FileResponse,
  JsonResponse,
  LoginResponse,
  LoginData,
  UserInfoResponse,
  UserInfo,
  RoleInfoResponse,
  RoleInfo,
}
