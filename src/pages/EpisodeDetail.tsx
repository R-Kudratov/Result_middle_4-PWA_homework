import { useParams } from 'react-router-dom'
import { DetailTextCardLayout } from '@entities'
import { Text } from '@mantine/core'
import { NavigateButton } from '@features'
import { useFetch } from '@shared/hooks'
import { Loader } from '@shared/ui'
import type { EpisodeType } from '@shared/types'
import { API_CONFIG } from '@shared/api'

const EpisodeDetail = () => {
  const { id } = useParams<{ id: string }>()
  const [episode, isLoading] = useFetch<EpisodeType>(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.EPISODES}/${id}`
  )

  if (isLoading) return <Loader />

  return (
    <div>
      {!episode ? (
        <Text size='xl' mb={20}>
          Эпизод не найден
        </Text>
      ) : (
        <DetailTextCardLayout name={episode.name} creationDate={episode.created}>
          <p>Дата выхода: {episode.air_date}</p>
          <p>Номер эпизода: {episode.episode}</p>
        </DetailTextCardLayout>
      )}
      <NavigateButton to={'/episodes'}>Вернуться к списку эпизодов</NavigateButton>
    </div>
  )
}

export default EpisodeDetail
