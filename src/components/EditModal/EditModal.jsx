import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useFormik } from "formik";
import * as Yup from "yup";
import UpdateComment from "../UpdateComment/UpdateComment";
import UpdatePost from "../UpdatePost/UpdatePost";

export default function EditModal({ model, type, setIsModalOpen }) {
  console.log(model);
  const handleSubmit = (values) => {
    console.log(values);
  };
  const handleValidation = Yup.object({
    body: Yup.string().required("Body is required"),
    image: Yup.mixed()
      .nullable()
      .test("fileSize", "File size is too large (4MB max)", (value) => {
        if (!value) return true;
        return value.size <= 4 * 1024 * 1024;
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
  const formik = useFormik({
    initialValues: {
      body: null,
      image: null,
    },
    validationSchema: handleValidation,

    onSubmit: handleSubmit,
  });

  const renderModel = () => {
    switch (type) {
      case "comment":
        return (
            <UpdateComment comment={model} />
          
        );
      case "post":
        return (
         <UpdatePost post={model} />
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="relative">
        <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl min-w-xl">
          {renderModel()}
        </div>
        <button
          onClick={() => setIsModalOpen(false)}
          className="absolute top-4 right-4 cursor-pointer text-white bg-red-500 duration-200 hover:bg-red-600 rounded-full p-2 size-6 flex items-center justify-center"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>
    </div>
  );
}
