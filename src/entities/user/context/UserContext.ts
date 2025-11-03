import { createContext } from 'react'
import type { ContextDefaultValueType } from '@shared/types/contextTypes'

const defaultValue: ContextDefaultValueType = {
  username: null,
  login: () => {},
  logout: () => {},
}
export const UserContext = createContext(defaultValue)
