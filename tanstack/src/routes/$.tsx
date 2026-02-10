import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/$')({
  loader: async ({ params }) => {
    console.log('QUERYING')
    if (!params._splat) return

    const data = await fetch(
      `http://localhost:3000/api/${encodeURIComponent(params._splat)}`,
    ).then((res) => res.json())

    return data
  },
  component: RouteComponent,
})

function RouteComponent() {
  const data = Route.useLoaderData()

  return (
    <main className="flex items-center justify-center h-screen">
      <div className="p-8 bg-orange-100 rounded-md border border-amber-700">
        <p className="font-bold text-xl">{data.message}</p>
        <p>Your query has been logged. Return home to view all logs.</p>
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
