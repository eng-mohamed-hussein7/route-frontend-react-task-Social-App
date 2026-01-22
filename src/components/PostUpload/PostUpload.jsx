import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import FormField from "../ui/FormField/FormField";
import { faImage, faPaperPlane } from "@fortawesome/free-regular-svg-icons";
import { useFormik } from "formik";
import { AuthContext } from "./../../context/Auth.context";
import { useContext, useState } from "react";
import * as Yup from "yup";
import { toast } from "react-toastify";
import axios from "axios";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { UserInfoContext } from './../../context/userInfo.context';

export default function PostUpload({ GetAllPosts }) {
  
  const {userInfo} = useContext(UserInfoContext)
  console.log(userInfo);
  
  const validationSchema = Yup.object({
    body: Yup.string()
      .required("Post content is required")
      .max(500, "Post content must be at most 500 characters")
      .min(1, "Post content must be at least 1 character"),
    image: Yup.mixed()
      .nullable()
      .test("fileSize", "File size is too large (5MB max)", (value) => {
        if (!value) return true;
        return value.size <= 5 * 1024 * 1024;
      })
      .test("fileType", "Only image files are allowed", (value) => {
        if (!value) return true;
        return [
          "image/jpeg",
          "image/gif",
          "image/png",
          "image/webp",
          "image/jpg",
        ].includes(value.type);
      }),
  });
  const { token } = useContext(AuthContext);
  async function handleSubmit(values) {
    try {
      const formData = new FormData();
      formData.append("body", values.body);
      if (values.image) {
        formData.append("image", values.image);
      }
      const options = {
        url: "https://linked-posts.routemisr.com/posts",
        method: "POST",
        headers: {
          token,
        },
        data: formData,
      };
      const { data } = await axios.request(options);

      if (data.message === "success") {
        toast.success("Post created successfully!");
        formik.resetForm();
        GetAllPosts();
        setImagePreview(null);
      }
    } catch (error) {
      toast.error("Failed to create post. Please try again.");
    }
  }
  const formik = useFormik({
    initialValues: {
      body: "",
      image: null,
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  const [imagePreview, setImagePreview] = useState(null);

  function handleImageChange(event) {
    const file = event.currentTarget.files[0];
    formik.setFieldValue("image", file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  }
  return (
    <>
      <section className="pt-4 ">
        <form
          className="container max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-5"
          onSubmit={formik.handleSubmit}
        >
          <header className="flex items-center gap-2 mb-3">
            <div className="avatar rounded-full border-2 border-blue-300/20">
              <img
                src={userInfo.photo}
                alt="my profile image"
                className="size-12 rounded-full"
              />
            </div>
            <div className="author">
              <h2 className="fony-semibold">Create a Post</h2>
              <p className="text-gray-500 text-sm -mt-1">
                Share your thoughts with the world
              </p>
            </div>
          </header>
          <FormField
            elementType="textarea"
            id="body"
            inputName="body"
            placeholder="What's on your mind?"
            className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            value={formik.values.body}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.body}
            touched={formik.touched.body}
          />

          {imagePreview && (
            <div className="preview relative">
              <img
                src={imagePreview}
                alt="uploaded image"
                className="w-full aspect-video object-cover rounded-2xl mt-3"
              />
              <button
                onClick={() => {
                  setImagePreview(null);
                  formik.setFieldValue("image", null);
                }}
                type="button"
                className="absolute top-2 right-2 bg-red-600 text-gray-300 rounded-full hover:scale-115 transition-transform duration-200 size-8 cursor-pointer flex items-center justify-center"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="image-upload-btn">
              <label
                htmlFor="image"
                className="px-3 py-2 border border-gray-400/40 rounded-md cursor-pointer text-gray-600 hover:scale-105 transition-transform duration-200"
              >
                <div className="space-x-1">
                  <FontAwesomeIcon icon={faImage} />
                  <span>Photo</span>
                </div>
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
              className="hover:scale-105 transition-transform duration-200 bg-linear-to-r to-blue-400 from-blue-500 border-0 text-white px-5 py-2 rounded-md cursor-pointer"
            >
              {" "}
              <span>Post</span>
              <FontAwesomeIcon icon={faPaperPlane} className="ml-2" />
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
