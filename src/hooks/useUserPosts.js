import axios from "axios";

function useUserPosts(userId,token) {
     const options = {
      method: "GET",
      url: `https://linked-posts.routemisr.com/users/${userId}/posts?limit=10`,
      headers: {
        token,
      },
    };
    return axios.request(options);
}