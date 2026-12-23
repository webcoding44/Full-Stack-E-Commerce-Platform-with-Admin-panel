export default function StoreLoading() {
  return (
    <div className="container-page py-8" aria-busy="true" aria-label="Loading">
      <div className="skeleton h-5 w-56 rounded" />
      <div className="skeleton mt-6 h-40 rounded-xl" />
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="space-y-3">
            <div className="skeleton aspect-square rounded-xl" />
            <div className="skeleton h-4 w-3/4 rounded" />
            <div className="skeleton h-4 w-1/3 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
