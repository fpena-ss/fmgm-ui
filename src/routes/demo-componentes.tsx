import { createFileRoute } from '@tanstack/react-router'
import { DemoComponentes } from '@features/demo/components/DemoComponentes'

export const Route = createFileRoute('/demo-componentes')({
  component: DemoComponentes,
})
