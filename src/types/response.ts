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
  token: z.string(),
  // refreshToken: z.string(),
})

const UserInfoSchema = z.object({
  email: z.string(),
  role: z.string(),
  deleted: z.boolean().default(false),
  avatar: z.string().default(''),
})

const RoleInfoSchema = z.object({
  name: z.string(),
  insidePermissions: z.array(z.string()),
  outsidePermissions: z.array(z.string()),
})

const TicketCreateSchema = z.object({
  ticket_id: z.string(),
})

const TicketInfoSchema = z.object({
  ticket_id: z.string(),
  creator: z.string(),
  price: z.number(),
  goods_link: z.string(),
  notes: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  status: z.enum(['pending', 'approved', 'rejected']),
})

const JsonResponseSchema = JsonResponse()
const LoginResponseSchema = JsonResponse(LoginDataSchema)
const UserInfoResponseSchema = JsonResponse(UserInfoSchema)
const UserListResponseSchema = JsonResponse(z.array(UserInfoSchema))
const RoleInfoResponseSchema = JsonResponse(RoleInfoSchema)
const TicketInfoResponseSchema = JsonResponse(TicketInfoSchema)
const TicketListResponseSchema = JsonResponse(z.array(TicketInfoSchema))
const TicketCreateResponseSchema = JsonResponse(TicketCreateSchema)

type FileResponse = z.infer<typeof FileResponseSchema>
type JsonResponse<T extends z.ZodTypeAny = z.ZodAny> = z.infer<ReturnType<typeof JsonResponse<T>>>
type LoginResponse = z.infer<typeof LoginResponseSchema>
type LoginData = z.infer<typeof LoginDataSchema>
type UserInfoResponse = z.infer<typeof UserInfoResponseSchema>
type UserInfo = z.infer<typeof UserInfoSchema>
type UserListResponse = z.infer<typeof UserListResponseSchema>
type RoleInfoResponse = z.infer<typeof RoleInfoResponseSchema>
type RoleInfo = z.infer<typeof RoleInfoSchema>
type TicketInfoResponse = z.infer<typeof TicketInfoResponseSchema>
type TicketListResponse = z.infer<typeof TicketListResponseSchema>
type TicketInfo = z.infer<typeof TicketInfoSchema>
type TicketCreateResponse = z.infer<typeof TicketCreateResponseSchema>

export {
  JsonResponseSchema,
  LoginResponseSchema,
  FileResponseSchema,
  UserInfoResponseSchema,
  UserListResponseSchema,
  RoleInfoResponseSchema,
  TicketInfoResponseSchema,
  TicketListResponseSchema,
  TicketCreateResponseSchema,
}
export type {
  FileResponse,
  JsonResponse,
  LoginResponse,
  LoginData,
  UserInfoResponse,
  UserInfo,
  UserListResponse,
  RoleInfoResponse,
  RoleInfo,
  TicketInfoResponse,
  TicketListResponse,
  TicketInfo,
  TicketCreateResponse,
}
