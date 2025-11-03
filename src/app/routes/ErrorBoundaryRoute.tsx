import { ErrorBoundary } from '../providers'

export const ErrorBoundaryRoute = ({ children }: { children: React.ReactNode }) => {
  return <ErrorBoundary>{children}</ErrorBoundary>
}
