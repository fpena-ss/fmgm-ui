import { createFileRoute, redirect } from '@tanstack/react-router'

// El menú del CMS apunta a "quienes-somos"; la página vive en /about-us.
export const Route = createFileRoute('/quienes-somos')({
  beforeLoad: () => {
    throw redirect({ to: '/about-us', replace: true })
  },
})
