import { useLocation, useNavigate } from 'react-router-dom'
import { Paper, Container, Title, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useUser } from '@features'
import { Button } from '@shared/ui'

const Login = () => {
  const user = useUser()
  const navigate = useNavigate()
  const location = useLocation()
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      username: '',
    },
    validate: {
      username: (value) => (value.trim() ? null : 'Необходимо заполнить логин'),
    },
  })

  const from = location.state?.from || '/'

  const handleSubmit = (username: string) => {
    user.login(username, () => {
      navigate(from, { replace: true })
    })
  }

  return (
    <Container>
      <Title>Авторизация</Title>
      <Text c='dimmed' fz='sm'>
        Введите логин
      </Text>
      <Paper withBorder shadow='md' radius='xl' p='xl' mt='lg'>
        <form onSubmit={form.onSubmit((values) => handleSubmit(values.username))}>
          <TextInput
            withAsterisk
            placeholder='Иван Иванов'
            size='md'
            radius='xl'
            key={form.key('username')}
            {...form.getInputProps('username')}
          />
          <Button fullWidth mt='lg' type='submit'>
            Войти
          </Button>
        </form>
      </Paper>
    </Container>
  )
}

export default Login
