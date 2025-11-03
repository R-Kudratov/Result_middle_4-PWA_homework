import { Suspense } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Group, Container, Card, Flex } from '@mantine/core'
import { Loader } from '@shared/ui'
import { UserStatus } from '@features'

const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
  `hover:bg-[#24475b] px-4 py-1 rounded-3xl duration-200 ease-in-out ${
    isActive ? 'text-gray-500' : ''
  }`

export const Layout = () => {
  return (
    <Flex direction='column' align='center' w={800}>
      <Container className='fixed z-100 top-5'>
        <Card bg='#192b3a' px={12} py={8} radius='xl' shadow='md'>
          <Group gap={16}>
            <NavLink to='/' className={navLinkStyle}>
              Главная
            </NavLink>
            <NavLink to='/characters' className={navLinkStyle}>
              Персонажи
            </NavLink>
            <NavLink to='/locations' className={navLinkStyle}>
              Локации
            </NavLink>
            <NavLink to='/episodes' className={navLinkStyle}>
              Эпизоды
            </NavLink>
            <div className='hover:bg-[#24475b] px-4 py-1 rounded-3xl duration-200 ease-in-out cursor-pointer'>
              <UserStatus />
            </div>
          </Group>
        </Card>
      </Container>
      <main className='w-full mt-15'>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
    </Flex>
  )
}
