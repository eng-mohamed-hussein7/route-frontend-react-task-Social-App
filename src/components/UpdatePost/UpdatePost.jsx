import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import FormField from "../ui/FormField/FormField";
import { useFormik } from "formik";
import * as Yup from "yup";
import { faImage, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/Auth.context";
import axios from "axios";
import { toast } from "react-toastify";

export default function UpdatePost({ post }) {
  const { token } = useContext(AuthContext);
  const [imagePreview, setImagePreview] = useState(post.image);

  async function handleSubmit(values) {
    const formData = new FormData();
    formData.append("body", values.body);

    if (values.image && typeof values.image !== "string") {
      formData.append("image", values.image);
    }

    const options = {
      url: `https://linked-posts.routemisr.com/posts/${post._id}`,
      method: "PUT",
      headers: { token },
      data: formData,
    };

    const { data } = await axios.request(options);
    if (data.message === "success") {
      toast.success("Post updated successfully!");
      setTimeout(() => {
        window.location.reload();
      }, 5000);
    }
  }

  const handleValidation = Yup.object({
    body: Yup.string().required("Body is required"),
    image: Yup.mixed()
      .nullable()
      .test("fileSize", "File size is too large (4MB max)", (value) => {
        if (!value || typeof value === "string") return true;
        return value.size <= 4 * 1024 * 1024;
      })
      .test("fileType", "Only images are allowed", (value) => {
        if (!value || typeof value === "string") return true;
        return ["image/jpeg", "image/png", "image/webp", "image/jpg"].includes(
          value.type,
        );
      }),
  });

  const formik = useFormik({
    initialValues: {
      body: post?.body || "",
      image: post?.image || null,
    },
    validationSchema: handleValidation,
    onSubmit: handleSubmit,
  });

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      formik.setFieldValue("image", file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  return (
    <>
      <form onSubmit={formik.handleSubmit} className="p-4 space-y-4">
        <h3 className="text-xl font-bold border-b pb-2">Update Post</h3>

        <figure className="relative group">
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Post preview"
              className="object-cover rounded-xl w-full aspect-video"
            />
          )}
        </figure>

        <div className="space-y-4">
          <FormField
            elementType="textarea"
            id="body"
            inputName="body"
            className="w-full h-32 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            value={formik.values.body}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.body}
            touched={formik.touched.body}
          />

          <div className="flex items-center justify-between">
            <div>
              <label
                htmlFor="image"
                className="btn-upload flex items-center gap-2 cursor-pointer bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                <FontAwesomeIcon icon={faImage} className="text-blue-500" />
                <span>Change Photo</span>
              </label>
              <FormField
                elementType="input"
                id="image"
                inputName="image"
                inputType="file"
                className="hidden"
                onChange={handleImageChange}
                onBlur={formik.handleBlur}
                errors={formik.errors.image}
                touched={formik.touched.image}
              />
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 rounded-md text-white transition-all bg-blue-500 hover:bg-blue-600 cursor-pointer"
            >
              <span>Update</span>
              <FontAwesomeIcon icon={faPaperPlane} />{" "}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
