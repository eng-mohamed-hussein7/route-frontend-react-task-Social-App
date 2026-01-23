import { useFormik } from "formik";
import FormField from "../ui/FormField/FormField";
import * as Yup from "yup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import axios from "axios";
import { AuthContext } from "./../../context/Auth.context";
import { toast } from "react-toastify";

export default function UpdateComment({ comment }) {
  const { token } = useContext(AuthContext);
  async function handleSubmit(values) {
    const options = {
      url: `https://linked-posts.routemisr.com/comments/${comment._id}`,
      method: "PUT",
      headers: {
        token,
      },
      data: {
        content: values.content,
      },
    };
    const { data } = await axios.request(options);

    if (data.message === "success") {

      toast.success("Comment updated successfully");
      setTimeout(() => {
        window.location.reload();
      }, 5000);
    }
  }
  const handleValidation = Yup.object({
    content: Yup.string().required("Content is required"),
  });
  const formik = useFormik({
    initialValues: {
      content: comment.content,
    },
    enableReinitialize: true,
    validationSchema: handleValidation,
    onSubmit: handleSubmit,
  });
  return (
    <>
      <h3 className="text-lg font-bold mb-4">update comment</h3>
      <form onSubmit={formik.handleSubmit} className="space-y-2">
        <div className="comment-field relative grow">
          <FormField
            elementType="input"
            id="content"
            inputName="content"
            inputType="text"
            className="flex ps-4 py-3 rounded-full w-full"
            value={formik.values.content}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.content}
            touched={formik.touched.content}
          />
          <button
            type="submit"
            className="absolute end-2 top-1/2 -translate-y-1/2 text-white bg-blue-500 size-10 rounded-full cursor-pointer"
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
      </form>
    </>
  );
}
