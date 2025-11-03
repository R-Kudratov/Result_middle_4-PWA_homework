import { Card, Container, Divider, Flex, Title, Text } from '@mantine/core'

type DetailTextCardProps = {
  name: string
  creationDate: string
  children: React.ReactNode
}

export const DetailTextCardLayout = ({
  name,
  creationDate,
  children,
}: DetailTextCardProps) => {
  return (
    <Card w={600} mb={40} p={20} mx='auto' radius='lg' bg='#192b3a' shadow='lg'>
      <Flex w={'100%'} direction='column' align='center' gap={10}>
        <Title size={40}>{name}</Title>
        <Container className='text-md'>{children}</Container>

        <Divider w='90%' my='sm' color='gray.7' />

        <Container>
          <Title size={24} mb={8} c='gray.7'>
            Дата создания
          </Title>
          <Text size='sm' c='gray.7' className='text-gray-600'>
            {new Date(creationDate).toLocaleString('ru-RU', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </Container>
      </Flex>
    </Card>
  )
}
