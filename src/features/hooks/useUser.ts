import { use } from 'react'
import { UserContext } from '@entities'

export const useUser = () => use(UserContext)
