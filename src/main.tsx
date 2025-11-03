import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './app/App'

import './index.css'
import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'

createRoot(document.getElementById('root')!).render(
  <MantineProvider defaultColorScheme='dark'>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </MantineProvider>
)
