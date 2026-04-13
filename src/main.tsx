import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { ChakraProvider, defaultSystem, Center, Spinner } from "@chakra-ui/react"
import { Toaster } from "./components/ui/toaster"
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ChakraProvider value={defaultSystem}>
      <Suspense
        fallback={
          <Center h="100vh">
            <Spinner size="xl" />
          </Center>
        }
      >
        <App />
      </Suspense>
      <Toaster />
    </ChakraProvider>
  </React.StrictMode>,
)
