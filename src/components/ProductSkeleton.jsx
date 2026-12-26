export default function ProductSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden animate-pulse"
        >
          <div className="aspect-[4/3] bg-slate-200/70" />
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-20 bg-slate-200 rounded-full" />
              <div className="h-4 w-16 bg-slate-200 rounded-full" />
            </div>
            <div className="h-4 w-3/4 bg-slate-200 rounded" />
            <div className="h-3.5 w-1/2 bg-slate-100 rounded" />
            <div className="pt-2 flex items-center justify-between">
              <div className="h-5 w-24 bg-slate-200 rounded" />
              <div className="h-9 w-28 bg-slate-200 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
