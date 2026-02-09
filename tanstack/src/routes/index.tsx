import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [data, setData] = useState<
    { _id: string; query: string; createdAt: string }[]
  >([])

  useEffect(() => {
    fetch('/api/logs')
      .then((res) => res.json())
      .then((json) => setData(json))
  }, [])

  return (
    <main className="flex items-center justify-center h-screen">
      <div className="p-8 bg-orange-100 rounded-md border border-amber-700">
        <p className="font-bold text-xl">Welcome</p>
        <p>Navigate to a random route to see it added to the logs below!</p>
        <div className="mt-4 flex flex-col gap-4 h-64 overflow-auto">
          {data.map((item) => (
            <div key={item._id}>
              <p className="font-medium">[Query] {item.query}</p>
              <p className="text-sm text-neutral-700">
                Requested @ {item.createdAt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
