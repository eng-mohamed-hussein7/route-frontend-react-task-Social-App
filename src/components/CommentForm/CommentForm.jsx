import { useFormik } from "formik";
import * as Yup from "yup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import FormField from "./../ui/FormField/FormField";

export default function CommentForm({ initialValue = "", onSubmit, userPhoto, placeholder = "Write a comment..." }) {
  const formik = useFormik({
    initialValues: { content: initialValue },
    enableReinitialize: true, 
    validationSchema: Yup.object({
      content: Yup.string().required().max(300).min(1),
    }),
    onSubmit: (values) => {
      onSubmit(values.content);
      formik.resetForm();
    },
  });

  return (
    <form className="grid grid-cols-[auto_1fr] gap-4" onSubmit={formik.handleSubmit}>
      {userPhoto && <img className="size-10 rounded-full" src={userPhoto} alt="user" />}
      <div className="comment-field relative grow">
        <FormField
          elementType="input"
          placeholder={placeholder}
          id="content"
          inputName="content"
          className="flex ps-4 py-3 rounded-full w-full"
          value={formik.values.content}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <button type="submit" className="absolute end-2 top-1/2 -translate-y-1/2 text-white bg-blue-500 size-10 rounded-full">
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </div>
    </form>
  );
}