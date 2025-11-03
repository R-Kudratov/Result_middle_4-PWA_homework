import { LocationCardLayout } from '@entities'
import { Flex } from '@mantine/core'
import { Loader } from '@shared/ui'
import { useInfiniteScroll } from '@shared/hooks'
import type { LocationType } from '@shared/types'
import { API_CONFIG } from '@shared/api'

const Locations = () => {
  const { data, isInitialLoading, isLoading, lasElementRef } =
    useInfiniteScroll<LocationType>(API_CONFIG.ENDPOINTS.LOCATIONS)

  if (isInitialLoading) {
    return <Loader />
  }

  return (
    <Flex gap={20} w='100%' wrap={'wrap'} justify='center'>
      {data.map((location, index) => (
        <div
          ref={index === data.length - 1 ? lasElementRef : undefined}
          key={location.id}
        >
          <LocationCardLayout locationData={location} />
        </div>
      ))}
      {isLoading && (
        <div className='w-full relative py-6'>
          <Loader />
        </div>
      )}
    </Flex>
  )
}

export default Locations
