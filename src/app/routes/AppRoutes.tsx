import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ErrorBoundaryRoute } from './ErrorBoundaryRoute'
import { PrivateRoute } from './PrivateRoute'
import { Layout } from '@widgets'

const Characters = lazy(() => import('@pages/Characters'))
const CharacterDetail = lazy(() => import('@pages/CharacterDetail'))
const Episodes = lazy(() => import('@pages/Episodes'))
const EpisodeDetail = lazy(() => import('@pages/EpisodeDetail'))
const Home = lazy(() => import('@pages/Home'))
const Login = lazy(() => import('@pages/Login'))
const Logout = lazy(() => import('@pages/Logout'))
const Locations = lazy(() => import('@pages/Locations'))
const LocationDetail = lazy(() => import('@pages/LocationDetail'))
const NotFound = lazy(() => import('@pages/NotFound'))

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route
          index
          element={
            <ErrorBoundaryRoute>
              <Home />
            </ErrorBoundaryRoute>
          }
        />
        <Route element={<PrivateRoute />}>
          <Route path='/characters'>
            <Route
              index
              element={
                <ErrorBoundaryRoute>
                  <Characters />
                </ErrorBoundaryRoute>
              }
            />
            <Route
              path=':id'
              element={
                <ErrorBoundaryRoute>
                  <CharacterDetail />
                </ErrorBoundaryRoute>
              }
            />
          </Route>
          <Route path='/episodes'>
            <Route
              index
              element={
                <ErrorBoundaryRoute>
                  <Episodes />
                </ErrorBoundaryRoute>
              }
            />
            <Route
              path=':id'
              element={
                <ErrorBoundaryRoute>
                  <EpisodeDetail />
                </ErrorBoundaryRoute>
              }
            />
          </Route>
          <Route path='/locations'>
            <Route
              index
              element={
                <ErrorBoundaryRoute>
                  <Locations />
                </ErrorBoundaryRoute>
              }
            />
            <Route
              path=':id'
              element={
                <ErrorBoundaryRoute>
                  <LocationDetail />
                </ErrorBoundaryRoute>
              }
            />
          </Route>
        </Route>
      </Route>
      <Route path='/login' element={<Login />} />
      <Route path='/logout' element={<Logout />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}
