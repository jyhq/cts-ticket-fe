interface LoginParams<T = unknown> {
  username: string
  password: string
}

interface UserInfoParams<T = unknown> {
  username: string
}

interface RoleInfoParams<T = unknown> {
  name: string
}

type LogoutParams = UserInfoParams

interface RefreshTokenParams<T = unknown> {
  refreshToken: string
}
