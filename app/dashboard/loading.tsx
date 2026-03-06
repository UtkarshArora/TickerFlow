export default function DashboardLoading() {
  return (
    <main className="min-h-screen p-4 grid grid-cols-12 gap-4">
      <header className="col-span-12 flex items-center justify-between border-b border-gray-800 pb-4">
        <div className="h-6 w-48 bg-gray-800 animate-pulse rounded" />
        <div className="h-4 w-32 bg-gray-800 animate-pulse rounded" />
      </header>
      <div className="col-span-12 lg:col-span-8 h-96 bg-gray-900 animate-pulse rounded" />
      <div className="col-span-12 lg:col-span-4 h-96 bg-gray-900 animate-pulse rounded" />
      <div className="col-span-12 h-72 bg-gray-900 animate-pulse rounded" />
    </main>
  );
}
