export default function PostCardSkeleton() {
  return (
    <div className="post-card bg-white p-8 rounded-2xl shadow-lg space-y-4 animate-pulse">
      {/* Header - Avatar and User Info */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Avatar skeleton */}
          <div className="size-12 rounded-full bg-gray-200"></div>
          <div className="space-y-2">
            {/* Name skeleton */}
            <div className="h-4 w-28 bg-gray-200 rounded"></div>
            {/* Time skeleton */}
            <div className="h-3 w-20 bg-gray-200 rounded"></div>
          </div>
        </div>
        {/* Menu button skeleton */}
        <div className="h-6 w-4 bg-gray-200 rounded"></div>
      </header>

      {/* Post content */}
      <figure className="post-info space-y-4">
        {/* Caption skeleton - multiple lines */}
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-200 rounded"></div>
          <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
        </div>
        {/* Image skeleton */}
        <div className="-mx-8">
          <div className="w-full h-80 bg-gray-200"></div>
        </div>
      </figure>

      {/* Reactions section */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Reaction icons skeleton */}
          <div className="flex items-center gap-1">
            <div className="size-6 rounded-full bg-gray-200"></div>
            <div className="size-6 rounded-full bg-gray-200"></div>
          </div>
          {/* Likes count skeleton */}
          <div className="h-4 w-16 bg-gray-200 rounded"></div>
        </div>
        {/* Comments count skeleton */}
        <div className="h-4 w-20 bg-gray-200 rounded"></div>
      </div>

      {/* Action buttons skeleton */}
      <div className="-mx-8 flex items-center border-y border-gray-200 py-4">
        <div className="flex-1 flex justify-center">
          <div className="h-5 w-14 bg-gray-200 rounded"></div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="h-5 w-20 bg-gray-200 rounded"></div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="h-5 w-14 bg-gray-200 rounded"></div>
        </div>
      </div>

      {/* Comments section skeleton */}
      <section className="comments space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="flex gap-3">
            {/* Comment avatar */}
            <div className="size-10 rounded-full bg-gray-200 shrink-0"></div>
            <div className="flex-1 space-y-2">
              {/* Comment bubble */}
              <div className="bg-gray-100 rounded-2xl p-3 space-y-2">
                <div className="h-3 w-24 bg-gray-200 rounded"></div>
                <div className="h-3 w-full bg-gray-200 rounded"></div>
                <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
