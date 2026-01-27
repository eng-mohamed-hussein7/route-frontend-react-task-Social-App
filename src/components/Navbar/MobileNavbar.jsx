import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUserGroup,
  faVideo,
  faBell,
  faBars,
  faXmark,
  faSearch,
  faPlus,
  faEnvelope,
  faUser,
  faStore,
  faGamepad,
  faBookmark,
  faGear,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useContext } from "react";
import { UserInfoContext } from "../../context/userInfo.context";
import { Link } from "react-router";

export default function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { userInfo } = useContext(UserInfoContext);

  const navItems = [
    { icon: faHouse, label: "Home", active: true },
    { icon: faUserGroup, label: "Friends", badge: 5 },
    { icon: faVideo, label: "Watch" },
    { icon: faStore, label: "Market" },
    { icon: faBell, label: "Alerts", badge: 3 },
  ];

  const menuItems = [
    { icon: faUser, label: "My Profile", path: `/profile/${userInfo?._id}` },
    { icon: faBookmark, label: "Saved Posts", path: "#" },
    { icon: faGamepad, label: "Gaming", path: "#" },
    { icon: faGear, label: "Settings", path: "/settings" },
  ];

  return (
    <>
      {/* Top Header Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="size-10 rounded-xl bg-linear-to-br from-blue-500 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-200">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="font-bold text-xl bg-linear-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
              Social
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="size-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <FontAwesomeIcon icon={faSearch} />
            </button>

            {/* Messages */}
            <button className="size-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all duration-200 cursor-pointer relative">
              <FontAwesomeIcon icon={faEnvelope} />
              <span className="absolute -top-1 -right-1 size-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                2
              </span>
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="size-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
            </button>
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        {isSearchOpen && (
          <div className="px-4 pb-3 animate-slideDown">
            <div className="relative">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search..."
                autoFocus
                className="w-full pl-11 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white border border-transparent focus:border-blue-400 transition-all duration-200"
              />
            </div>
          </div>
        )}
      </header>

      {/* Slide-out Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-70 transition-all duration-300 ${
          isMenuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        ></div>

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Menu Header */}
          <div className="p-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <img
                src={
                  userInfo
                    ? userInfo.photo
                    : "https://linked-posts.routemisr.com/uploads/default-profile.png"
                }
                alt="Profile"
                className="size-14 rounded-full border-3 border-blue-400"
              />

              <div>
                <h3 className="font-semibold text-gray-800">
                  {userInfo ? userInfo.name : "John Doe"}
                </h3>
                <p className="text-sm text-gray-500">
                  @
                  {userInfo
                    ? userInfo.email.slice(0, userInfo.email.indexOf("@"))
                    : "johndoe"}
                </p>
              </div>
            </div>
            <Link
              to={`/profile/${userInfo?._id}`}
              className="w-full mt-4 py-2.5 bg-linear-to-r from-blue-500 to-blue-400 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-500 transition-all duration-200 cursor-pointer text-center"
            >
              View Profile
            </Link>
          </div>

          {/* Menu Items */}
          <nav className="p-4">
            <ul className="space-y-1">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200"
                  >
                    <span className="size-10 rounded-xl bg-gray-100 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={item.icon}
                        className="text-gray-600"
                      />
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="border-t border-gray-100 my-4"></div>

            {/* Logout */}
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
              }}
              className="flex items-center gap-3 px-4 py-3  w-full rounded-xl text-red-500 hover:bg-red-50 transition-all duration-200"
            >
              <span className="size-10 rounded-xl bg-red-50 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faRightFromBracket}
                  className="text-red-500"
                />
              </span>
              <span className="font-medium">Sign Out</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 cursor-pointer relative ${
                item.active
                  ? "text-blue-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className="relative">
                <FontAwesomeIcon
                  icon={item.icon}
                  className={`text-xl ${item.active ? "text-blue-500" : ""}`}
                />
                {item.badge && (
                  <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
              {item.active && (
                <span className="absolute -bottom-2 w-8 h-1 bg-blue-500 rounded-full"></span>
              )}
            </button>
          ))}

          {/* Create Post FAB */}
          <button className="absolute -top-6 left-1/2 -translate-x-1/2 size-14 rounded-full bg-linear-to-br from-blue-500 to-blue-400 text-white shadow-lg shadow-blue-300 flex items-center justify-center hover:scale-110 transition-all duration-200 cursor-pointer">
            <FontAwesomeIcon icon={faPlus} className="text-xl" />
          </button>
        </div>
      </nav>

      {/* Spacer for fixed header */}
      <div className="lg:hidden h-16"></div>
    </>
  );
}
