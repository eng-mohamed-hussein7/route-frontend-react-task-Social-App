import { useContext } from "react";
import { AuthContext } from "../context/Auth.context";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

export function usePosts() {
  const { token } = useContext(AuthContext);

  const { data, refetch, error, isLoading, isError, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: GetAllPosts,
    refetchInterval: 2000 * 60,
    refetchOnMount: false,
  });

  function GetAllPosts() {
    const options = {
      url: "https://linked-posts.routemisr.com/posts?limit=50&page=110",
      method: "GET",
      headers: {
        token,
      },
    };
    return axios.request(options);
  }

  return { data, refetch, error, isLoading, isError, isFetching };
}
