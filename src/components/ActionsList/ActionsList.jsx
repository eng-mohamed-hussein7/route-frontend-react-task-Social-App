import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "./../../context/Auth.context";
import axios from "axios";
import EditModal from "../EditModal/EditModal";

export default function ActionsList({ isHidden = true, model, type }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { token } = useContext(AuthContext);
  async function HandelDelete(id, type) {
    const options = {
      method: "DELETE",
      headers: {
        token,
      },
    };
    if (type === "post") {
      options.url = `https://linked-posts.routemisr.com/posts/${model._id}`;
      const { data } = await axios.request(options);
      if (data.message === "success") {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        setTimeout(() => {
          location.reload();
        }, 2000);
      }
    }

    if (type === "comment") {
      options.url = `https://linked-posts.routemisr.com/comments/${model._id}`;
      const { data } = await axios.request(options);
      if (data.message === "success") {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        setTimeout(() => {
          location.reload();
        }, 2000);
      }
    }
  }
  return (
    <>
      <div className={`actions ${isHidden ? "hidden" : "block"}`}>
        <ul className="bg-white shadow-lg rounded-md p-2 w-40 absolute right-6 top-2 z-10 *:hover:bg-gray-100 *:p-2 *:cursor-pointer duration-200">
          <li>
            <button
              type="button"
              className="text-yellow-500 cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <FontAwesomeIcon icon={faEdit} />
              Edit
            </button>
          </li>
          <li>
            <button
              type="button"
              className="text-red-600 cursor-pointer"
              onClick={() => {
                Swal.fire({
                  title: "Are you sure?",
                  text: "You won't be able to revert this!",
                  icon: "warning",
                  showCancelButton: true,
                  confirmButtonColor: "#3085d6",
                  cancelButtonColor: "#d33",
                  confirmButtonText: "Yes, delete it!",
                }).then((result) => {
                  if (result.isConfirmed) {
                    HandelDelete(id, type);
                  }
                });
              }}
            >
              <FontAwesomeIcon icon={faTrash} />
              Delete
            </button>
          </li>
        </ul>
      </div>
      {isModalOpen && <EditModal model={model} type={type} setIsModalOpen ={setIsModalOpen}/>}
    </>
  );
}
