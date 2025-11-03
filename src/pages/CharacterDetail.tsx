import { useParams } from 'react-router-dom'
import { DetailCharacterCardLayout } from '@entities'
import { Text } from '@mantine/core'
import { NavigateButton } from '@features'
import { useFetch } from '@shared/hooks'
import { Loader } from '@shared/ui'
import { API_CONFIG } from '@shared/api'

import type { CharacterType } from '@shared/types'

const CharacterDetail = () => {
  const { id } = useParams<{ id: string }>()
  const [character, isLoading] = useFetch<CharacterType>(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHARACTERS}/${id}`
  )

  if (isLoading) return <Loader />

  return (
    <div>
      {!character ? (
        <Text size='xl' mb={20}>
          Персонаж не найден
        </Text>
      ) : (
        <DetailCharacterCardLayout character={character} />
      )}
      <NavigateButton to={'/characters'}>Вернуться к списку персонажей</NavigateButton>
    </div>
  )
}

export default CharacterDetail
