import CommentCard from "../CommentCard/CommentCard";
import { useContext, useState } from "react";
import { UserInfoContext } from "./../../context/userInfo.context";
import FormField from "./../ui/FormField/FormField";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { AuthContext } from "../../context/Auth.context";
import { toast } from "react-toastify";

export default function Comments({ postInfo, commentLimit }) {
  const allComments = postInfo.comments ? [...postInfo.comments].reverse() : [];
  const [comments, setComments] = useState(allComments);
  const { token } = useContext(AuthContext);

  async function handleSubmit(values) {
    const options = {
      url: `https://linked-posts.routemisr.com/comments`,
      method: "POST",
      headers: {
        token,
      },
      data: {
        content: values.content,
        post: postInfo._id,
      },
    };

    const { data } = await axios(options);
    if (data.message === "success") {
      formik.resetForm();
      toast.success("Comment added successfully");
      const newComments = data.comments;
      setComments(newComments);
    }
  }

  function validationSchema() {
    return Yup.object({
      content: Yup.string()
        .required("Comment content is required")
        .max(300, "Comment content must be at most 300 characters")
        .min(1, "Comment content must be at least 1 character"),
    });
  }

  const formik = useFormik({
    initialValues: {
      content: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  const { userInfo } = useContext(UserInfoContext);

  return (
    <>
      <section className="add-comment">
        <form
          className="grid grid-cols-[auto_1fr] gap-4 "
          onSubmit={formik.handleSubmit}
        >
          <img
            className="size-10 rounded-full"
            src={userInfo.photo}
            alt="user profile"
          />
          <div className="comment-field relative">
            <FormField
              elementType="input"
              placeholder="Write a comment..."
              id="content"
              inputName="content"
              className="flex ps-4 py-3 rounded-full "
              value={formik.values.content}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              touched={formik.touched.content}
            />
            <button
              type="submit"
              className=" flex items-center justify-center absolute cursor-pointer end-2 top-1/2 -translate-y-1/2 text-white bg-linear-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 duration-300 size-10 rounded-full"
            >
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </div>
        </form>
      </section>
      <section className="comments">
        {comments.length > 0 ? (
          <div className="all-comments space-y-4">
            {comments.slice(0, commentLimit).map((comment) => (
              <CommentCard
                commentInfo={comment}
                key={comment._id}
                userId={userInfo._id}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">No comments yet!</p>
        )}
      </section>
    </>
  );
}
