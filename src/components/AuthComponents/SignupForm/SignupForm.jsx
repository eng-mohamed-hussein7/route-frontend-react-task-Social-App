import {
  faArrowRight,
  faCalendar,
  faEnvelope,
  faLock,
  faSpinner,
  faUser,
  faVenusMars,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router";
import * as yup from "yup";
import Divider from "../../ui/Divider/Divider";
import SocialButtons from "../../SocialButtons/SocialButtons";
import axios from "axios";
import { toast } from "react-toastify";
import FormField from "../../ui/FormField/FormField";

export default function SignupForm() {
  const navigate = useNavigate();

  const passwordRegex =
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;

  const signUpSchema = yup.object({
    name: yup
      .string()
      .required("name is required")
      .min(3, "name must be at least 3 characters")
      .max(20, "name can not be more than 20 characters"),

    email: yup.string().required("email is required").email("email is invalid"),

    password: yup
      .string()
      .required("password is required")
      .matches(
        passwordRegex,
        "Password should be at least eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"
      ),

    rePassword: yup
      .string()
      .required("confirm password is required")
      .oneOf(
        [yup.ref("password")],
        "Password and confirm password should be the same"
      ),

    dateOfBirth: yup.string().required("date of birth is required"),

    gender: yup
      .string()
      .required("Gender is required")
      .oneOf(["male", "female"], "Pleasae select a valid gender"),
  });

  async function handleSubmit(values) {
    try {
      const { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signup",
        values
      );
      console.log(data);
      if (data.message === "success") {
        toast.success("your account has been created");

        setTimeout(() => {
          navigate("/login");
        }, 5000);
      }else{
        console.log(data.response);
        toast.error(data.error);
      }
    } catch (ex) {
      toast.error(ex.response.data.error);
    }
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    validationSchema: signUpSchema,
    onSubmit: handleSubmit,
  });

  return (
    <section className="signup-form bg-gray-100 py-12 min-h-screen flex items-center justify-center">
      <form
        className="bg-white max-w-lg mx-auto p-8 rounded-2xl shadow space-y-5"
        onSubmit={formik.handleSubmit}
      >
        <header className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Craete account</h2>
          <p>
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400">
              Login
            </Link>
          </p>
        </header>

        <SocialButtons />

        <Divider text={"or continue with email"} />

        <div className="form-controls space-y-4">
          <FormField
            elementType={"input"}
            inputType={"text"}
            labelText={"Full Name"}
            id={"name"}
            inputName={"name"}
            placeholder={"Enter your full name"}
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            inputIcon={faUser}
            errors={formik.errors.name}
            touched={formik.touched.name}
          />

          <FormField
            elementType={"input"}
            inputType={"email"}
            labelText={"Email Address"}
            id={"email"}
            inputName={"email"}
            placeholder={"name@example.com"}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            inputIcon={faEnvelope}
            errors={formik.errors.email}
            touched={formik.touched.email}
          />

          <FormField
            elementType={"input"}
            inputType={"password"}
            labelText={"password"}
            id={"password"}
            inputName={"password"}
            placeholder={"************************"}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            inputIcon={faLock}
            errors={formik.errors.password}
            touched={formik.touched.password}
          />

          <FormField
            elementType={"input"}
            inputType={"Password"}
            labelText={"Confirm Password"}
            id={"rePassword"}
            inputName={"rePassword"}
            placeholder={"************************"}
            value={formik.values.rePassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            inputIcon={faLock}
            errors={formik.errors.rePassword}
            touched={formik.touched.rePassword}
          />

          <div className="flex gap-3 items-center *:grow">
            <FormField
              elementType={"input"}
              inputType={"date"}
              labelText={"Date Of Birth"}
              id={"dateOfBirth"}
              inputName={"dateOfBirth"}
              value={formik.values.dateOfBirth}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              inputIcon={faCalendar}
              errors={formik.errors.dateOfBirth}
              touched={formik.touched.dateOfBirth}
            />

            <FormField
              elementType={"select"}
              labelText={"Gender"}
              id={"gender"}
              inputName={"gender"}
              value={formik.values.gender}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              inputIcon={faVenusMars}
              errors={formik.errors.gender}
              touched={formik.touched.gender}
              placeholder={"Select your gender"}
              options={[
                { value: "male", text: "Male" },
                { value: "female", text: "Female" },
              ]}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting}
          className="btn disabled:cursor-not-allowed disabled:bg-linear-to-r disabled:from-gray-500 disabled:to-gray-400 w-full py-3 bg-linear-to-r to-blue-400 from-blue-600 text-white font-bold border-none"
        >
          {formik.isSubmitting ? (
            <>
              <span>Creating Your Account</span>
              <FontAwesomeIcon icon={faSpinner} spin />
            </>
          ) : (
            <>
              <span>Create Account</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </>
          )}
        </button>
      </form>
    </section>
  );
}
