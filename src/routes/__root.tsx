import { useEffect } from 'react'
import { createRootRoute, Outlet, useRouterState } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Header } from '@features/header/components/Header'
import { Footer } from '@features/footer/components/Footer'
import { ProvidersLayer } from '@providers/ProvidersLayer'
import { WorkInProgress } from '@shared/components/WorkInProgress'

const ScrollToTop = () => {
  const { location } = useRouterState()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])
  return null
}

const RootLayout = () => (
  <>
    <ProvidersLayer>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-fmgm-background">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </ProvidersLayer>
  </>
)

export const Route = createRootRoute({ 
  component: RootLayout,
  notFoundComponent: WorkInProgress,
})
