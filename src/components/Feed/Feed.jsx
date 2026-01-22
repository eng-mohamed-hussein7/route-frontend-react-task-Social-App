import PostCard from "../PostCard/PostCard";
import PostCardSkeleton from "../Skeleton/PostCardSkeleton";

export default function Feed({ posts, isLoading, isError, error }) {
  if (isLoading) {
    return (
      <section className="py-10 px-5">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">
            Lastest posts
          </h2>
          <div className="loading space-y-5">
            {[...Array(5)].map((_, index) => (
              <PostCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <div className="error-message text-red-500">
        <p>Error loading posts: {error.message}</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="no-posts-message text-gray-500">
        <p>No posts available.</p>
      </div>
    );
  }

  return (
    <>
      <section className="py-10 px-5">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">
            Lastest posts
          </h2>
          <div className="all-posts space-y-5">
            {posts.map((post) => (
              <PostCard postInfo={post} key={post._id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
