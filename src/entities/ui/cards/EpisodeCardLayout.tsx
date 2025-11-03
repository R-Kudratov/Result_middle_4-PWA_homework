import { TextCardLayout } from '@shared/ui'
import type { EpisodeType } from '@shared/types'

export const EpisodeCardLayout = ({ episodeData }: { episodeData: EpisodeType }) => {
  return (
    <TextCardLayout url={`/episodes/${episodeData.id}`}>
      <p>Название: {episodeData.name}</p>
      <p>Дата выхода: {episodeData.air_date}</p>
      <p>Номер эпизода: {episodeData.episode}</p>
    </TextCardLayout>
  )
}
