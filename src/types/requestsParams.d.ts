interface LoginParams<T = unknown> {
  email: string
  password: string
}

interface UserRegisterParams<T = unknown> {
  email: string
  password: string
  role: string
}

interface UserUpdateParams<T = unknown> {
  email: string
  role: string
  deleted: boolean
}

interface UserInfoParams<T = unknown> {
  email: string
}

interface RoleInfoParams<T = unknown> {
  name: string
}

type LogoutParams = UserInfoParams

interface RefreshTokenParams<T = unknown> {
  refreshToken: string
}

interface CreateTicketParams<T = unknown> {
  price: number
  goods_link: string
  notes?: string | null
}

interface TicketUpdateParams<T = unknown> {
  ticket_id: string
  price: number
  goods_link: string
  notes?: string | null
  status: string
}
