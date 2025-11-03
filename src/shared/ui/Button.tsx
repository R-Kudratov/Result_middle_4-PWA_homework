import { Button as MantineButton } from '@mantine/core'
import type { ButtonProps as MantineButtonProps } from '@mantine/core'
import type React from 'react'

interface ButtonProps extends MantineButtonProps {
  onClick?: () => void
  children: React.ReactNode
  type?: 'button' | 'reset' | 'submit'
}

export const Button = ({ onClick, children, ...rest }: ButtonProps) => {
  return (
    <MantineButton onClick={onClick} radius={'xl'} size='md' color='lime' {...rest}>
      {children}
    </MantineButton>
  )
}
