import Feed from "../../components/Feed/Feed";
import PostUpload from "../../components/PostUpload/PostUpload";
import LeftSidebar from "../../components/Sidebar/LeftSidebar";
import RightSidebar from "../../components/Sidebar/RightSidebar";
import MobileNavbar from "../../components/Navbar/MobileNavbar";
import { usePosts } from "../../hooks/usePosts";
import Layout from "../../components/Layout/Layout";

export default function Home() {
  const { data, refetch, error, isLoading, isError, isFetching } = usePosts();

  const posts = data?.data?.posts ? [...data.data.posts].reverse() : [];
  return (
    <>
      <Layout>
        <PostUpload GetAllPosts={refetch} />
        <Feed
          posts={posts}
          isLoading={isLoading}
          isError={isError}
          error={error}
        />
      </Layout>
    </>
  );
}
