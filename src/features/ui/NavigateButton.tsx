import { useNavigate } from 'react-router-dom'
import { Button } from '@shared/ui'

export const NavigateButton = ({
  to,
  children,
}: {
  to: string
  children: React.ReactNode
}) => {
  const navigate = useNavigate()
  return <Button onClick={() => navigate(to)}>{children}</Button>
}
