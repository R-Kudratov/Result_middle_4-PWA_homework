import { Title, Text, Image, Flex } from '@mantine/core'
import { NavigateButton } from '@features'
import NotFoundImage from '/images/404.png'

const NotFound = () => {
  return (
    <Flex direction='column' align='center' gap='md' w={600}>
      <Image src={NotFoundImage} alt='404' h={450} w='auto' fit='contain' />
      <Title>Ой! Эта страница не существует в нашей вселенной</Title>
      <Text>
        Возможно, Рик переместил эту страницу в другое измерение, или она просто не была
        создана. Но не волнуйтесь - мы поможем вам вернуться домой!
      </Text>
      <NavigateButton to={'/'}>Вернуться домой</NavigateButton>
    </Flex>
  )
}

export default NotFound
