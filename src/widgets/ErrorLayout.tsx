import { NavigateButton } from '@features'
import { Flex, Image, Title, Text } from '@mantine/core'
import NotFoundImage from '/images/404.png'

export const ErrorLayout = () => {
  return (
    <Flex direction='column' align='center' gap='md' w={600}>
      <Image src={NotFoundImage} alt='404' h={450} w='auto' fit='contain' />
      <Title>Ой! Похоже что-то пошло не так</Title>
      <Text>Но не волнуйтесь - мы поможем вам вернуться домой!</Text>
      <NavigateButton to={'/'}>Вернуться домой</NavigateButton>
    </Flex>
  )
}
