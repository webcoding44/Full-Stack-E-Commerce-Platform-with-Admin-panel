export default function ProductLoading() {
  return (
    <div className="container-page py-8" aria-busy="true" aria-label="Loading product">
      <div className="skeleton h-5 w-64 rounded" />
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="skeleton aspect-square rounded-xl" />
        <div className="space-y-4">
          <div className="skeleton h-4 w-24 rounded" />
          <div className="skeleton h-10 w-4/5 rounded" />
          <div className="skeleton h-5 w-48 rounded" />
          <div className="skeleton h-9 w-40 rounded" />
          <div className="skeleton h-24 rounded-lg" />
          <div className="skeleton h-14 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
