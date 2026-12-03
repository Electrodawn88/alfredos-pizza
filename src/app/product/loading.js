export default function Loading() {
  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-line pb-6">
        <div className="h-3 w-32 animate-pulse rounded-sm bg-panel-2" />
        <div className="mt-3 h-10 w-48 animate-pulse rounded-sm bg-panel-2" />
        <div className="mt-3 h-4 w-40 animate-pulse rounded-sm bg-panel-2" />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-80 animate-pulse border border-line bg-panel"
          />
        ))}
      </div>
    </section>
  );
}
