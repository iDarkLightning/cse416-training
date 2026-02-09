import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/$')({
  component: RouteComponent,
})

function RouteComponent() {
  const { _splat: params } = Route.useParams()
  const [message, setData] = useState(null)

  useEffect(() => {
    if (!params) return

    fetch(`/api/${encodeURIComponent(params)}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setData(data.message)
      })
  }, [params])

  return (
    <main className="flex items-center justify-center h-screen">
      <div className="p-8 bg-orange-100 rounded-md border border-amber-700">
        <p className="font-bold text-xl">
          {message === null ? 'Querying...' : message}
        </p>
        {!!message && (
          <p>Your query has been logged. Return home to view all logs.</p>
        )}
        <div className="mt-4">
          <Link to="/" className="underline w-full text-orange-700">
            {' '}
            Return Home
          </Link>
        </div>
      </div>
    </main>
  )
}
