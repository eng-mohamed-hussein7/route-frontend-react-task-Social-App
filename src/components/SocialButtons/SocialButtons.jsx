import { faFacebookF, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function SocialButtons() {
  return (
    <>
              <div className="social-btns flex gap-3 items-center *:grow">
                <button className="btn  hover:scale-105 transition-transform duration-200">
                  <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
                  <span>Google</span>
                </button>
                <button className="btn hover:scale-105 transition-transform duration-200 bg-blue-500 text-white">
                  <FontAwesomeIcon icon={faFacebookF} />
                  <span>Facebook</span>
                </button>
              </div>
    </>
  )
}
