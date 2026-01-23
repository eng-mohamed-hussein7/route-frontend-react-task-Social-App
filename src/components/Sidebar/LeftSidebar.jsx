import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUserGroup,
  faVideo,
  faStore,
  faGamepad,
  faBookmark,
  faFlag,
  faCalendarDays,
  faChevronDown,
  faGear,
  faBell,
  faEnvelope,
  faMoon,
  faCircleQuestion,
  faRightFromBracket,
  faImages,
  faNewspaper,
  faClock,
  faHeart,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { UserInfoContext } from "../../context/userInfo.context";
import { Link } from "react-router";

export default function LeftSidebar() {
  const { userInfo } = useContext(UserInfoContext);

  const mainMenuItems = [
    { icon: faHouse, label: "Home", active: true },
    { icon: faUserGroup, label: "Friends", badge: 5 },
    { icon: faVideo, label: "Watch", badge: "New" },
    { icon: faStore, label: "Marketplace" },
    { icon: faNewspaper, label: "News Feed" },
  ];

  const exploreItems = [
    { icon: faGamepad, label: "Gaming", color: "text-purple-500" },
    { icon: faImages, label: "Photos", color: "text-green-500" },
    { icon: faCalendarDays, label: "Events", color: "text-orange-500" },
    { icon: faFlag, label: "Pages", color: "text-red-500" },
    { icon: faChartLine, label: "Analytics", color: "text-cyan-500" },
  ];

  const shortcutItems = [
    {
      icon: faBookmark,
      label: "Saved Posts",
      description: "12 items saved",
      color: "text-yellow-500",
    },
    {
      icon: faClock,
      label: "Memories",
      description: "See your memories",
      color: "text-blue-500",
    },
    {
      icon: faHeart,
      label: "Favorites",
      description: "Quick access",
      color: "text-pink-500",
    },
  ];

  return (
    <aside className="w-72 h-screen sticky top-0 p-4 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {/* User Profile Card */}
      <div className="bg-white rounded-2xl shadow-lg p-5 mb-4">
        {/* Profile Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <img
              src={
                userInfo
                  ? userInfo.photo
                  : "https://linked-posts.routemisr.com/uploads/default-profile.png"
              }
              alt="Profile"
              className="size-14 rounded-full border-3 border-blue-400 p-0.5"
            />
            <span className="absolute bottom-0 right-0 size-4 bg-green-500 border-3 border-white rounded-full"></span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800 text-lg">
              {userInfo ? userInfo.name : "John Doe"}
            </h3>
            <p className="text-sm text-gray-500">
              @
              {userInfo
                ? userInfo.email.slice(0, userInfo.email.indexOf("@"))
                : "johndoe"}
            </p>
          </div>
          <Link to="/settings" className="size-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors duration-200 cursor-pointer">
            <FontAwesomeIcon icon={faGear} />
          </Link>
        </div>

        {/* User Bio */}
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          Frontend Developer | React Enthusiast | Coffee Lover ☕
        </p>

        {/* User Stats */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-linear-to-r from-blue-50 to-purple-50 rounded-xl">
          <div className="text-center hover:scale-105 transition-transform duration-200 cursor-pointer">
            <span className="block text-xl font-bold bg-linear-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              248
            </span>
            <span className="text-xs text-gray-500">Posts</span>
          </div>
          <div className="text-center hover:scale-105 transition-transform duration-200 cursor-pointer border-x border-gray-200">
            <span className="block text-xl font-bold bg-linear-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              1.2K
            </span>
            <span className="text-xs text-gray-500">Friends</span>
          </div>
          <div className="text-center hover:scale-105 transition-transform duration-200 cursor-pointer">
            <span className="block text-xl font-bold bg-linear-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              4.5K
            </span>
            <span className="text-xs text-gray-500">Followers</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mt-4">
          <Link
            to={`/profile/${userInfo?._id}`}
            className="flex items-center justify-center flex-1 py-2 bg-linear-to-r from-blue-500 to-blue-400 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-500 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
          >
            View Profile
          </Link>
          <button className="size-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors duration-200 cursor-pointer">
            <FontAwesomeIcon icon={faBell} />
          </button>
          <button className="size-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors duration-200 cursor-pointer relative">
            <FontAwesomeIcon icon={faEnvelope} />
            <span className="absolute -top-1 -right-1 size-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              3
            </span>
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
          Main Menu
        </h4>
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <Link to={`/`}
                className={`flex items-center justify-between gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                  item.active
                    ? "bg-linear-to-r from-blue-500 to-blue-400 text-white shadow-md shadow-blue-200"
                    : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`size-9 rounded-lg flex items-center justify-center ${
                      item.active
                        ? "bg-white/20"
                        : "bg-gray-100 group-hover:bg-blue-100"
                    }`}
                  >
                    <FontAwesomeIcon
                      icon={item.icon}
                      className={`${item.active ? "text-white" : "text-gray-500 group-hover:text-blue-500"}`}
                    />
                  </span>
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                      item.active
                        ? "bg-white text-blue-500"
                        : typeof item.badge === "number"
                          ? "bg-red-500 text-white"
                          : "bg-linear-to-r from-green-400 to-emerald-500 text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Explore Section */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
          Explore
        </h4>
        <ul className="space-y-1">
          {exploreItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 hover:translate-x-1 transition-all duration-200 group"
              >
                <span className="size-9 rounded-lg bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors duration-200">
                  <FontAwesomeIcon icon={item.icon} className={item.color} />
                </span>
                <span className="font-medium">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Shortcuts Section */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-3 px-3">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Your Shortcuts
          </h4>
          <button className="text-xs text-blue-500 hover:text-blue-600 font-medium cursor-pointer">
            Edit
          </button>
        </div>
        <ul className="space-y-1">
          {shortcutItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 hover:translate-x-1 transition-all duration-200 group"
              >
                <span className="size-10 rounded-xl bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors duration-200">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className={`text-lg ${item.color}`}
                  />
                </span>
                <div>
                  <span className="font-medium block">{item.label}</span>
                  <span className="text-xs text-gray-400">
                    {item.description}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        {/* See More Button */}
        <button className="w-full mt-3 py-2.5 text-blue-500 font-medium hover:bg-blue-50 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer">
          <span>See More</span>
          <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
        </button>
      </div>

      {/* Settings & Support */}
      <div className="bg-white rounded-2xl shadow-lg p-4">
        <ul className="space-y-1">
          <li>
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200 group"
            >
              <span className="size-9 rounded-lg bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center">
                <FontAwesomeIcon icon={faMoon} className="text-indigo-500" />
              </span>
              <span className="font-medium flex-1">Dark Mode</span>
              {/* Toggle Switch */}
              <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                <div className="size-5 bg-white rounded-full shadow absolute top-0.5 left-0.5 transition-transform duration-200"></div>
              </div>
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200 group"
            >
              <span className="size-9 rounded-lg bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faCircleQuestion}
                  className="text-gray-500"
                />
              </span>
              <span className="font-medium">Help & Support</span>
            </a>
          </li>
          <li>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-200 group cursor-pointer w-full"
            >
              <span className="size-9 rounded-lg bg-red-50 group-hover:bg-red-100 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faRightFromBracket}
                  className="text-red-500"
                />
              </span>
              <span className="font-medium">Sign Out</span>
            </button>
          </li>
        </ul>
      </div>

      {/* Footer Links */}
      <div className="mt-4 px-3">
        <p className="text-xs text-gray-400 leading-relaxed">
          <a href="#" className="hover:text-gray-600 hover:underline">
            Privacy
          </a>{" "}
          ·
          <a href="#" className="hover:text-gray-600 hover:underline">
            {" "}
            Terms
          </a>{" "}
          ·
          <a href="#" className="hover:text-gray-600 hover:underline">
            {" "}
            Advertising
          </a>{" "}
          ·
          <a href="#" className="hover:text-gray-600 hover:underline">
            {" "}
            Cookies
          </a>
        </p>
        <p className="text-xs text-gray-400 mt-1">SocialApp © 2026</p>
      </div>
    </aside>
  );
}
