import type { LoginType, LogoutType } from '../authTypes'

export type ContextDefaultValueType = {
  username: string | null
  login: LoginType
  logout: LogoutType
}
