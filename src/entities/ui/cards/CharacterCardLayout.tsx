import { Link } from 'react-router-dom'
import { Card, Image, Container } from '@mantine/core'
import type { CharacterType } from '@shared/types'

export const CharacterCardLayout = ({
  characterData,
}: {
  characterData: CharacterType
}) => {
  return (
    <Link
      to={`/characters/${characterData.id}`}
      className='block hover:scale-101 hover:-translate-y-0.5 hover:opacity-80 duration-200 ease-in-out'
    >
      <Card w={240} h={360} p={8} bg='#192b3a' shadow='md' radius='lg'>
        <Card.Section h='65%'>
          <Image
            src={characterData.image}
            alt={characterData.name}
            h={'100%'}
            fit={'cover'}
          />
        </Card.Section>
        <Container className='text-sm' my='auto' pt={8}>
          <p>Имя: {characterData.name}</p>
          <p>Статус: {characterData.status}</p>
          <p>Вид: {characterData.species}</p>
          {characterData.type && <p>Тип: {characterData.type}</p>}
          <p>Пол: {characterData.gender}</p>
        </Container>
      </Card>
    </Link>
  )
}
