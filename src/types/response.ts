import { z } from 'zod'

const FileResponseSchema = z.object({
  filename: z.string(),
  file: z.instanceof(Blob),
})

const JsonResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T = z.any() as unknown as T) =>
  z.object({
    code: z.number(),
    message: z.string(),
    data: dataSchema,
  })

const LoginResponseSchema = JsonResponseSchema(
  z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
)

type FileResponse = z.infer<typeof FileResponseSchema>
type JsonResponse<T extends z.ZodTypeAny = z.ZodAny> = z.infer<
  ReturnType<typeof JsonResponseSchema<T>>
>
type LoginResponse = z.infer<typeof LoginResponseSchema>

export { JsonResponseSchema, LoginResponseSchema, FileResponseSchema }
export type { JsonResponse, LoginResponse, FileResponse }
