import {
  faArrowRight,
  faEnvelope,
  faLock,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router";
import * as yup from "yup";
import Divider from "../../ui/Divider/Divider";
import SocialButtons from "../../SocialButtons/SocialButtons";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext, useState } from "react";
import { AuthContext } from "../../../context/Auth.context";
import { UserInfoContext } from "../../../context/userInfo.context";
import FormField from "./../../ui/FormField/FormField";

export default function LoginForm() {
  const { setUserInfo } = useContext(UserInfoContext);
  const { setToken } = useContext(AuthContext);
  const [wrongCredentials, setWrongCredentials] = useState(null);
  const navigate = useNavigate();

  const passwordRegex =
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;

  const loginSchema = yup.object({
    email: yup.string().required("email is required").email("email is invalid"),

    password: yup
      .string()
      .required("password is required")
      .matches(
        passwordRegex,
        "Password should be at least eight characters, at least one upper case English letter, one lower case English letter, one number and one special character",
      ),
  });

  async function handleSubmit(values) {
    try {
      const { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        values,
      );
      setToken(data.token);
      localStorage.setItem("token", data.token);

      if (data.message === "success") {
        const { data: userInfo } = await axios.get(
          "https://linked-posts.routemisr.com/users/profile-data",
          {
            headers: {
              token: data.token,
            },
          },
        );
        if (userInfo.message === "success") {
          setUserInfo(userInfo.user);
          localStorage.setItem("userInfo", JSON.stringify(userInfo.user));
          console.log(userInfo);
          
        }

        toast.success("welcome");

        setTimeout(() => {
          navigate("/");
        }, 5000);
      }
    } catch (ex) {
      setWrongCredentials(ex.response.data.error);
      console.log(ex);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: handleSubmit,
  });

  return (
    <section className="signup-form bg-gray-100 py-12 min-h-screen flex items-center justify-center">
      <form
        className="bg-white w-lg mx-auto p-8 rounded-2xl shadow space-y-5"
        onSubmit={formik.handleSubmit}
      >
        <header className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Login</h2>
          <p>
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-400">
              sign up
            </Link>
          </p>
        </header>

        <SocialButtons />

        <Divider text={"or continue with email"} />

        <div className="form-controls space-y-4">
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
        </div>

        {wrongCredentials && (
          <div className="text-red-500 -mt-3">{wrongCredentials}</div>
        )}

        <button
          type="submit"
          disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting}
          className="btn disabled:cursor-not-allowed disabled:bg-linear-to-r disabled:from-gray-500 disabled:to-gray-400 w-full py-3 bg-linear-to-r to-blue-400 from-blue-600 text-white font-bold border-none"
        >
          {formik.isSubmitting ? (
            <>
              <span>Please wait, signing you in!</span>
              <FontAwesomeIcon icon={faSpinner} spin />
            </>
          ) : (
            <>
              <span>Sign in</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </>
          )}
        </button>
      </form>
    </section>
  );
}
