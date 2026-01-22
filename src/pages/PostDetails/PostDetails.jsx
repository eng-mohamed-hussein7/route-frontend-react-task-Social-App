import axios from "axios";
import { useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../../context/Auth.context";
import { useQuery } from "@tanstack/react-query";
import PostCard from "./../../components/PostCard/PostCard";
import PostCardSkeleton from "./../../components/Skeleton/PostCardSkeleton";
import Layout from "../../components/Layout/Layout";

export default function PostDetails() {
  const { token } = useContext(AuthContext);
  const { id } = useParams();
  function getPostDetails() {
    const options = {
      url: `https://linked-posts.routemisr.com/posts/${id}`,
      method: "GET",
      headers: {
        token,
      },
    };
    return axios.request(options);
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["postDetails", id],
    queryFn: getPostDetails,
  });
  if (isLoading) {
    return (
      <>
        <section className="py-10 px-5">
          <div className="container mx-auto max-w-3xl">
            <PostCardSkeleton />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Layout>
        <section className="py-10 px-5">
          <div className="container mx-auto max-w-3xl">
            <PostCard postInfo={data.data.post} commentLimit={10} />
          </div>
        </section>
      </Layout>
    </>
  );
}
