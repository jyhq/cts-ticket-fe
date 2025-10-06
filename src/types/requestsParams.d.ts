interface LoginParams<T = unknown> {
  email: string
  password: string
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
