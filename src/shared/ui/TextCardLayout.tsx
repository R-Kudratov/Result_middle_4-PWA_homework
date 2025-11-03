import { Link } from 'react-router-dom'
import { Card, Container } from '@mantine/core'

type TextCardProps = {
  url: string
  children: React.ReactNode
}

export const TextCardLayout = ({ url, children }: TextCardProps) => {
  return (
    <Link
      to={url}
      className='block hover:scale-101 hover:-translate-y-0.5 hover:opacity-80 duration-200 ease-in-out'
    >
      <Card w={300} h={120} px={4} shadow='md' radius='lg' bg={'#192b3a'}>
        <Container my={'auto'} className='text-sm'>
          {children}
        </Container>
      </Card>
    </Link>
  )
}
