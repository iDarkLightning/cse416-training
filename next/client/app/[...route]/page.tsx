import Link from "next/link";

const updateLog = async (params: string) => {
  if (!params) return;

  const data = await fetch(
    `http://localhost:8000/${encodeURIComponent(params)}`,
  ).then((res) => res.json());

  return data;
};

export default async function RouteComponent({
  params,
}: {
  params: { route: string[] };
}) {
  const splat = await params;
  const data = await updateLog(splat.route.join("/"));

  return (
    <main className="flex items-center justify-center h-screen">
      <div className="p-8 bg-orange-100 rounded-md border border-amber-700">
        <p className="font-bold text-xl">{data.message}</p>
        <p>Your query has been logged. Return home to view all logs.</p>
        <div className="mt-4">
          <Link href="/" className="underline w-full text-orange-700">
            {" "}
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
