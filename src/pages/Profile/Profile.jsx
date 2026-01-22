import { useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "./../../context/Auth.context";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import PostCard from "./../../components/PostCard/PostCard";
import PostCardSkeleton from "./../../components/Skeleton/PostCardSkeleton";
import Layout from "../../components/Layout/Layout";

import ProfileInfo from "../../components/ProfileInfo/ProfileInfo";

export default function Profile() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const { data, refetch, error, isLoading, isError, isFetching } = useQuery({
    queryKey: ["userPosts", id],
    queryFn: fetchUserPosts,
    refetchOnMount: false,
    refetchInterval: 10000 * 60 * 60,
  });
  function fetchUserPosts() {
    const options = {
      method: "GET",
      url: `https://linked-posts.routemisr.com/users/${id}/posts?limit=10`,
      headers: {
        token,
      },
    };
    return axios.request(options);
  }
  if (isLoading) return <PostCardSkeleton />;
  if (isError) return <h1>{error.message}</h1>;

  return (
    <>
      <Layout>
        <ProfileInfo/>
        {data?.data?.posts.length === 0 ? (
          <h1 className="text-center mt-8 text-gray-600">No posts available</h1>
        ) : (
          <section className="container max-w-4xl mx-auto space-y-4 mt-8">
            {data?.data?.posts.map((post) => (
              <PostCard key={post._id} postInfo={post} />
            ))}
          </section>
        )}
      </Layout>
    </>
  );
}
