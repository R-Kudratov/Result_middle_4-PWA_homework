import { TextCardLayout } from '@shared/ui'
import type { LocationType } from '@shared/types'

export const LocationCardLayout = ({ locationData }: { locationData: LocationType }) => {
  return (
    <TextCardLayout url={`/locations/${locationData.id}`}>
      <p>Название: {locationData.name}</p>
      <p>Тип: {locationData.type}</p>
      <p>Измерение: {locationData.dimension}</p>
    </TextCardLayout>
  )
}
