import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router-dom'
import { router } from './app/Router.jsx'
import AppWrapper from './app/AppWrapper.jsx'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

createRoot(document.getElementById('root')).render(
  <AppWrapper>
    <ReactQueryDevtools initialIsOpen={false}/>
    <RouterProvider router={router} />
  </AppWrapper>
)
