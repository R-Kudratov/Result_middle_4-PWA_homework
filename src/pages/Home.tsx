import { Text, Image, Flex } from '@mantine/core'
import Logo from '/images/Rick-And-Morty-Logo.png'

const Home = () => {
  return (
    <Flex direction='column' gap={20} align='center'>
      <Image src={Logo} alt='Rick and Morty logo' w={480} />
      <Text size='xl' w='90%' c='#00b5cc'>
        Исследуйте вселенную, полную безумных приключений, невероятных персонажей и
        удивительных локаций из культового мультсериала.
      </Text>
    </Flex>
  )
}

export default Home
