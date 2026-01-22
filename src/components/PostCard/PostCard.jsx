import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsisVertical,
  faHeart,
  faThumbsUp,
  faShareNodes,
} from "@fortawesome/free-solid-svg-icons";
import {
  faComment,
  faThumbsUp as faThumbsUpRegular,
} from "@fortawesome/free-regular-svg-icons";
import { Link } from "react-router";
import Comments from "../Comments/Comments";
import { useContext, useState } from "react";
import ActionsList from "../ActionsList/ActionsList";
import { UserInfoContext } from "../../context/userInfo.context";
export default function PostCard({ postInfo, commentLimit = 3 }) {
  const [isHidden, setIsHidden] = useState(true);
  const {userInfo} = useContext(UserInfoContext);
  
  return (
    <>
      <div className="post-card bg-white p-8 rounded-2xl shadow-lg space-y-4">
        <header className=" flex justify-between items-center space-y-5">
          <div className="flex items-center gap-2">
              <img
                className="size-12 rounded-full"
                src={postInfo.user.photo}
                alt="user profile"
              />

            <div>
              <h3 className="font-semibold"> {postInfo.user.name} </h3>
              <Link to={`/post/${postInfo._id}`}>
                <time className="block text-gray-700 text-sm -mt-1">
                  {new Date(postInfo.createdAt).toLocaleDateString()}
                </time>
              </Link>
            </div>
          </div>
          <div>
            {postInfo.user._id === userInfo._id && (
            <div className="actions relative">
              <button
                className="cursor-pointer"
                onClick={() => {
                  setIsHidden(!isHidden);
                }}
              >
                <FontAwesomeIcon icon={faEllipsisVertical} />
              </button>
              <ActionsList isHidden={isHidden} type={"post"} model={postInfo}/>
            </div>
            )}
          </div>
        </header>

        <figure className="post-info">
          <figcaption className="mb-5 text-gray-700">
            {" "}
            {postInfo.body}
          </figcaption>
          {postInfo.image && (
            <picture className="block -mx-8">
              <img
                className="w-full h-120 object-cover object-center"
                src={postInfo.image}
                alt="post image"
              />
            </picture>
          )}
        </figure>

        <div className="reaction flex justify-between items-center">
          <div className="flex items-center gap-1">
            <div className="icons flex items-center *:flex *:items-center *:justify-center *:size-8 *:rounded-full *:cursor-pointer *:hover:scale-110 *:transition-transform *:duration-200">
              <div className="icon text-white bg-blue-400">
                <FontAwesomeIcon icon={faThumbsUp} />
              </div>
              <div className="icon text-white bg-red-400">
                <FontAwesomeIcon icon={faHeart} />
              </div>
            </div>
            <span>{Math.floor(Math.random()*100)} Likes</span>
          </div>
          <div>
            <span>{postInfo.comments.length} comment</span>
          </div>
        </div>
        <div className="action-btns -mx-8 flex items-center text-lg text-gray-700 border-y border-gray-400/30 py-4 *:grow *:cursor-pointer *:hover:text-blue-500 *:transition-all *:duration-300">
          <button>
            <FontAwesomeIcon icon={faThumbsUpRegular} />
            <span>Like</span>
          </button>
          <button>
            <FontAwesomeIcon icon={faComment} />
            <span>Comment</span>
          </button>
          <button>
            <FontAwesomeIcon icon={faShareNodes} />
            <span>Share</span>
          </button>
        </div>
        <Comments postInfo={postInfo} commentLimit={commentLimit} />
      </div>
    </>
  );
}
