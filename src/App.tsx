import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { useCardStore } from './store/cardStore'

export default function App() {
  const init = useCardStore((s) => s.init)

  useEffect(() => {
    init()
  }, [init])

  return <RouterProvider router={router} />
}
