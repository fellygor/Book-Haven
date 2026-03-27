const BookSkeleton = () => (
  <div className="flex flex-col h-full bg-white rounded-xl border overflow-hidden">
    {/* Image Placeholder */}
    <div className="aspect-[2/3] w-full bg-slate-200 animate-pulse" />
    <div className="p-4 flex flex-col flex-grow gap-3">
      {/* Title Placeholder */}
      <div className="h-4 bg-slate-200 rounded w-full animate-pulse" />
      <div className="h-4 bg-slate-200 rounded w-2/3 animate-pulse" />
      {/* Author Placeholder */}
      <div className="h-3 bg-slate-100 rounded w-1/2 mt-auto animate-pulse" />
    </div>
  </div>
);

export default BookSkeleton;

