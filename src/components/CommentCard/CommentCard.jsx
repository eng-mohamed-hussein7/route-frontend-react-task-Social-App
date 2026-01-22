import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import userImage from "../../assets/user.png";
import ActionsList from "../ActionsList/ActionsList";
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
export default function CommentCard({ commentInfo, userId }) {
  const image = commentInfo.commentCreator.photo.includes("undefined")
    ? userImage
    : commentInfo.commentCreator.photo;

  const [isHidden, setIsHidden] = useState(true);
  return (
    <>
      <section className="comments relative">
        <div className="comment-card flex gap-2">
          <img
            src={image}
            alt="profile image"
            className="size-12 rounded-full cursor-pointer"
          />
          <div className="comment-body grow">
            <div className="comment bg-gray-100 shadow p-4 rounded-lg">
              <h4 className="font-semibold cursor-pointer">
                {commentInfo.commentCreator.name}
              </h4>
              <p className="text-gray-600">{commentInfo.content}</p>
            </div>
            <div className="flex gap-2 items-center text-gray-500 mt-2 ml-1">
              <time>{new Date(commentInfo.createdAt).toLocaleString()}</time>
              <button className="cursor-pointer">like</button>
              <button className="cursor-pointer">reply</button>
            </div>
          </div>
        </div>
        {commentInfo.commentCreator._id === userId && (
          <div>
            <button
              className="absolute right-0 top-0 cursor-pointer p-2"
              onClick={() => {
                setIsHidden(!isHidden);
              }}
            >
              <FontAwesomeIcon icon={faEllipsisVertical} />
            </button>
            <ActionsList isHidden={isHidden} type={"comment"} model={commentInfo} />
          </div>
        )}
      </section>
    </>
  );
}
