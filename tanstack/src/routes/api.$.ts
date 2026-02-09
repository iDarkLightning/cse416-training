import { app } from '@/server/controller'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/$')({
  server: {
    handlers: {
      ANY: ({ request }) => app.fetch(request),
    },
  },
})
