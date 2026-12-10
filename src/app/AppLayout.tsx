import { Outlet } from 'react-router'
import Header from '../components/Header'
import TabBar from '../components/TabBar'
import { usePushSync } from '../hooks/usePushSync'

type Props = {
  tabBar?: boolean
}

export default function AppLayout({ tabBar = true }: Props) {
  usePushSync()

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-bg md:border-x md:border-line">
      <Header />
      <main className="flex-1 px-5 py-5">
        <Outlet />
      </main>
      {tabBar && <TabBar />}
    </div>
  )
}
