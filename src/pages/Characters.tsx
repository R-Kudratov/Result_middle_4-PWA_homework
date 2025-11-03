import { CharacterCardLayout } from '@entities'
import { Flex } from '@mantine/core'
import { Loader } from '@shared/ui'
import { useInfiniteScroll } from '@shared/hooks'
import { API_CONFIG } from '@shared/api'
import type { CharacterType } from '@shared/types'

const Characters = () => {
  const { data, isInitialLoading, isLoading, lasElementRef } =
    useInfiniteScroll<CharacterType>(API_CONFIG.ENDPOINTS.CHARACTERS)

  if (isInitialLoading) {
    return <Loader />
  }

  return (
    <Flex gap={20} w='100%' wrap={'wrap'} justify='center'>
      {data.map((character, index) => (
        <div
          ref={index === data.length - 1 ? lasElementRef : undefined}
          key={character.id}
        >
          <CharacterCardLayout characterData={character} />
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

export default Characters
