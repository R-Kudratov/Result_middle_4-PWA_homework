import type { CharacterType } from '@shared/types'
import { Card, Container, Flex, Title, Text, Image, Divider } from '@mantine/core'

export const DetailCharacterCardLayout = ({
  character,
}: {
  character: CharacterType
}) => {
  return (
    <Card w={800} mb={40} p={0} bg='#192b3a' radius='lg' shadow='lg'>
      <Flex>
        <Container w='50%' p={0}>
          <Image src={character.image} alt={character.name} />
        </Container>
        <Flex w='50%' p={32} direction='column' justify='space-between'>
          <Title size={40}>{character.name}</Title>
          <Container className='text-md'>
            <p>Статус: {character.status}</p>
            <p>Вид: {character.species}</p>
            <p>Пол: {character.gender}</p>
            {character.type && <p>Тип: {character.type}</p>}
          </Container>

          <Divider my='sm' color='gray.7' />
          <Container>
            <Title size={24} mb={8} c='gray.7'>
              Дата создания
            </Title>
            <Text c='gray.7'>
              {new Date(character.created).toLocaleString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </Container>
        </Flex>
      </Flex>
    </Card>
  )
}
