import { UserProvider } from './providers'
import { AppRoutes } from './routes'
import './App.css'

export const App = () => {
  return (
    <UserProvider>
      <AppRoutes />
    </UserProvider>
  )
}
