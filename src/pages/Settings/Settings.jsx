import { useContext } from "react";
import Layout from "../../components/Layout/Layout";
import FormField from "../../components/ui/FormField/FormField";
import { AuthContext } from "../../context/Auth.context";
import { useFormik } from "formik";
import * as Yup from "yup";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { toast } from "react-toastify";

export default function Settings() {
  const { token, setToken } = useContext(AuthContext);

  const validationSchema = Yup.object({
    currentPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string().required("New password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref("newPassword")], "Passwords must match"),
  });

  async function handleSubmit(values) {
    const { currentPassword, newPassword } = values;
    const body = {
      password: currentPassword,
      newPassword,
    };
    const options = {
      method: "PATCH",
      url: "https://linked-posts.routemisr.com/users/change-password",
      headers: {
        token,
      },
      data: body,
    };
    const { data } = await axios.request(options);
    if (data.message === "success") {
      toast.success("Password changed successfully");
      setToken(data.token);
      localStorage.setItem("token", data.token);
      formik.resetForm();
    } else {
      toast.error(data.message);
    }
  }

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });
  return (
    <>
      <Layout>
        <section className="p-5">
          <div className="change-password container mx-auto max-w-2xl">
            <form
              onSubmit={formik.handleSubmit}
              className="bg-white p-6 rounded-lg shadow-md space-y-4"
            >
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                Change Password
              </h2>
              <FormField
                elementType={"input"}
                inputType={"password"}
                labelText={"Current Password"}
                id={"currentPassword"}
                inputName={"currentPassword"}
                placeholder={"************************"}
                value={formik.values.currentPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                inputIcon={faLock}
                errors={formik.errors.currentPassword}
                touched={formik.touched.currentPassword}
              />

              <FormField
                elementType={"input"}
                inputType={"password"}
                labelText={"New Password"}
                id={"newPassword"}
                inputName={"newPassword"}
                placeholder={"************************"}
                value={formik.values.newPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                inputIcon={faLock}
                errors={formik.errors.newPassword}
                touched={formik.touched.newPassword}
              />

              <FormField
                elementType={"input"}
                inputType={"password"}
                labelText={"Confirm Password"}
                id={"confirmPassword"}
                inputName={"confirmPassword"}
                placeholder={"************************"}
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                inputIcon={faLock}
                errors={formik.errors.confirmPassword}
                touched={formik.touched.confirmPassword}
              />

              <button type="submit" className="form-btn">
                Change Password
              </button>
            </form>
          </div>
        </section>
      </Layout>
    </>
  );
}
