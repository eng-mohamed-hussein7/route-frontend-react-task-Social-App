import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCakeCandles,
  faCalendarDay,
  faEnvelopeOpen,
  faUser,
  faVenusMars,
} from "@fortawesome/free-solid-svg-icons";
import { UserInfoContext } from "../../context/userInfo.context";
import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import FormField from "../ui/FormField/FormField";
import { AuthContext } from "../../context/Auth.context";
import axios from "axios";
import { toast } from "react-toastify";

export default function ProfileInfo() {
  const { userInfo, setUserInfo } = useContext(UserInfoContext);
  const { token } = useContext(AuthContext);
  const [isActionsBtnHidden, setIsActionsBtnHidden] = useState(true);

  const [photo, setPhoto] = useState(userInfo.photo);

  const validationSchema = Yup.object({
    photo: Yup.mixed()
      .required("Please select an image")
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

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      formik.setFieldValue("photo", file);
      setPhoto(URL.createObjectURL(file));
      setIsActionsBtnHidden(false);
    }
  }
  const formik = useFormik({
    initialValues: {
      photo: null,
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });
  async function handleSubmit(values) {
    const formData = new FormData();
    formData.append("photo", values.photo);
    const options = {
      method: "PUT",
      url: "https://linked-posts.routemisr.com/users/upload-photo",
      headers: {
        token,
      },
      data: formData,
    };
    const { data } = await axios.request(options);
    if (data.message === "success") {
      toast.success("Profile updated successfully");
      const { data: userInfo } = await axios.get(
        "https://linked-posts.routemisr.com/users/profile-data",
        {
          headers: {
            token,
          },
        },
      );
      if (userInfo.message === "success") {
        setUserInfo(userInfo.user);
        
        setIsActionsBtnHidden(true);
      }
    }
  }
  return (
    <>
      <div className="user-Info mt-4 bg-white rounded-2xl shadow-lg">
        <div className="flex flex-col *:grow pb-8 border-b border-gray-200 md:flex-row-reverse">
          <form
            className="profile-image flex flex-col items-center justify-center space-y-3"
            onSubmit={formik.handleSubmit}
          >
            <img
              className="size-32 mx-auto rounded-full mt-6"
              src={photo}
              alt="user profile"
            />
            <div className="imgae-action">
              <FormField
                elementType="input"
                id="photo"
                inputName="photo"
                inputType="file"
                className="hidden"
                onChange={handleImageChange}
                onBlur={formik.handleBlur}
                errors={formik.errors.photo}
                touched={formik.touched.photo}
              />
              <label
                htmlFor="photo"
                className="flex px-4 items-center justify-center flex-1 py-2 bg-linear-to-r from-blue-500 to-blue-400 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-500 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
              >
                upload New Image
              </label>
            </div>
            <div
              className={`action-bts ${isActionsBtnHidden ? "hidden" : "flex"} justify-center gap-3`}
            >
              <button
                type="submit"
                className="flex p-4 items-center justify-center flex-1 py-2 bg-linear-to-r from-green-500 to-green-400 text-white rounded-xl font-medium hover:from-green-600 hover:to-green-500 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
              >
                save
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsActionsBtnHidden(true);
                  setPhoto(userInfo.photo);
                  formik.resetForm();
                }}
                className="flex p-4 items-center justify-center flex-1 py-2 bg-linear-to-r from-red-500 to-red-400 text-white rounded-xl font-medium hover:from-red-600 hover:to-red-500 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
              >
                cancel
              </button>
            </div>
          </form>
          <div className="info ps-4 pt-3">
            <div className="mt-4 ps-4">
              <h2 className=" font-semibold text-gray-400">
                <FontAwesomeIcon icon={faUser} />
                {`Full Name: `}
                <span className="font-bold">{userInfo.name}</span>
              </h2>
            </div>
            <div className="mt-4 ps-4">
              <h2 className="font-semibold text-gray-400">
                <FontAwesomeIcon icon={faEnvelopeOpen} /> {`Email: `}
                <span className="font-bold">{userInfo.email}</span>
              </h2>
            </div>
            <div className="mt-4 ps-4">
              <h2 className="font-semibold text-gray-400">
                <FontAwesomeIcon icon={faVenusMars} /> {`Gender: `}
                <span className="font-bold">{userInfo.gender}</span>
              </h2>
            </div>
            <div className="mt-4 ps-4">
              <h2 className="font-semibold text-gray-400">
                <FontAwesomeIcon icon={faCakeCandles} /> {`Data of birth: `}
                <span className="font-bold">{userInfo.dateOfBirth}</span>
              </h2>
            </div>
            <div className="mt-4 ps-4">
              <h2 className="font-semibold text-gray-400">
                <FontAwesomeIcon icon={faCalendarDay} /> {`Joined: `}
                <span className="font-bold">
                  {new Date(userInfo.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
