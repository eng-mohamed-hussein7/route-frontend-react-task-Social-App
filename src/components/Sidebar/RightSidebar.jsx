import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faFire,
  faHashtag,
  faEllipsisH,
  faXmark,
  faGift,
  faCakeCandles,
  faCheck,
  faCircle,
  faSearch,
  faVideo,
  faPhone,
  faPaperPlane,
  faThumbsUp,
  faComment,
  faShare,
  faLocationDot,
  faBriefcase,
  faGraduationCap,
  faUsers,
  faStar,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";

export default function RightSidebar() {
  const friendSuggestions = [
    {
      id: 1,
      name: "Sarah Wilson",
      username: "@sarahw",
      photo: "https://linked-posts.routemisr.com/uploads/default-profile.png",
      mutualFriends: 12,
      verified: true,
      occupation: "UI Designer at Google",
    },
    {
      id: 2,
      name: "Mike Johnson",
      username: "@mikej",
      photo: "https://linked-posts.routemisr.com/uploads/default-profile.png",
      mutualFriends: 8,
      verified: false,
      occupation: "Software Engineer",
    },
    {
      id: 3,
      name: "Emily Davis",
      username: "@emilyd",
      photo: "https://linked-posts.routemisr.com/uploads/default-profile.png",
      mutualFriends: 5,
      verified: true,
      occupation: "Product Manager",
    },
  ];

  const trendingTopics = [
    { tag: "ReactJS", posts: "12.5K", change: "+15%" },
    { tag: "TailwindCSS", posts: "8.2K", change: "+23%" },
    { tag: "JavaScript", posts: "45.1K", change: "+8%" },
    { tag: "WebDev", posts: "23.7K", change: "+12%" },
    { tag: "AI", posts: "67.3K", change: "+45%" },
  ];

  const activeContacts = [
    { name: "Alex Brown", status: "online", lastActive: "Active now" },
    { name: "Lisa Chen", status: "online", lastActive: "Active now" },
    { name: "David Kim", status: "away", lastActive: "5m ago" },
    { name: "Emma Wilson", status: "online", lastActive: "Active now" },
    { name: "James Lee", status: "offline", lastActive: "2h ago" },
  ];

  const upcomingEvents = [
    {
      title: "React Meetup 2026",
      date: "Jan 25",
      time: "6:00 PM",
      attendees: 128,
      image: "🎉",
    },
    {
      title: "Web Dev Conference",
      date: "Feb 10",
      time: "9:00 AM",
      attendees: 500,
      image: "💻",
    },
  ];

  return (
    <aside className="w-80 h-screen sticky top-0 p-4 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {/* Search Contacts */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <div className="relative">
          <FontAwesomeIcon
            icon={faSearch}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search contacts..."
            className="w-full pl-11 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white border border-transparent focus:border-blue-400 transition-all duration-200"
          />
        </div>
      </div>

      {/* Birthdays Section */}
      <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-2xl shadow-lg p-5 mb-4 border border-pink-100/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="size-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-lg shadow-pink-200">
            <FontAwesomeIcon icon={faCakeCandles} className="text-white text-xl" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Birthdays Today</h4>
            <p className="text-xs text-gray-500">Don't forget to wish them!</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-3 bg-white/70 rounded-xl backdrop-blur-sm">
          <div className="flex -space-x-3">
            {[1, 2, 3].map((_, index) => (
              <img
                key={index}
                src="https://linked-posts.routemisr.com/uploads/default-profile.png"
                alt="Birthday person"
                className="size-10 rounded-full border-3 border-white shadow-sm"
              />
            ))}
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Alex</span>, <span className="font-semibold">Lisa</span> and{" "}
              <span className="font-semibold">3 others</span> have birthdays today.
            </p>
          </div>
        </div>
        
        <button className="w-full mt-4 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-medium hover:from-pink-600 hover:to-purple-600 hover:scale-[1.02] hover:shadow-lg hover:shadow-pink-200 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
          <FontAwesomeIcon icon={faGift} />
          <span>Send Birthday Wishes</span>
        </button>
      </div>

      {/* Friend Suggestions */}
      <div className="bg-white rounded-2xl shadow-lg p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold text-gray-800">People You May Know</h4>
            <p className="text-xs text-gray-500">Based on mutual connections</p>
          </div>
          <button className="size-8 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 flex items-center justify-center transition-all duration-200 cursor-pointer">
            <FontAwesomeIcon icon={faEllipsisH} />
          </button>
        </div>
        
        <ul className="space-y-3">
          {friendSuggestions.map((friend) => (
            <li
              key={friend.id}
              className="p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group border border-transparent hover:border-gray-100"
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <img
                    src={friend.photo}
                    alt={friend.name}
                    className="size-14 rounded-xl border-2 border-gray-100 group-hover:border-blue-200 transition-colors duration-200"
                  />
                  {friend.verified && (
                    <span className="absolute -bottom-1 -right-1 size-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                      <FontAwesomeIcon icon={faCheck} className="text-white text-xs" />
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <h5 className="font-semibold text-gray-800 truncate">{friend.name}</h5>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{friend.occupation}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <FontAwesomeIcon icon={faUsers} className="text-gray-400 text-xs" />
                    <p className="text-xs text-gray-400">{friend.mutualFriends} mutual friends</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-500 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm">
                  <FontAwesomeIcon icon={faUserPlus} className="text-xs" />
                  <span>Add Friend</span>
                </button>
                <button className="size-9 rounded-lg text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-all duration-200 flex items-center justify-center cursor-pointer">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            </li>
          ))}
        </ul>
        
        <button className="w-full mt-3 py-2.5 text-blue-500 font-medium hover:bg-blue-50 rounded-xl transition-colors duration-200 cursor-pointer">
          See All Suggestions
        </button>
      </div>

      {/* Trending Topics */}
      <div className="bg-white rounded-2xl shadow-lg p-5 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="size-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
            <FontAwesomeIcon icon={faFire} className="text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Trending Today</h4>
            <p className="text-xs text-gray-500">What people are talking about</p>
          </div>
        </div>
        
        <ul className="space-y-2">
          {trendingTopics.map((topic, index) => (
            <li key={index}>
              <a
                href="#"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <span className="size-10 rounded-xl bg-gray-100 group-hover:bg-white group-hover:shadow-sm flex items-center justify-center transition-all duration-200">
                    <FontAwesomeIcon icon={faHashtag} className="text-gray-500 group-hover:text-blue-500" />
                  </span>
                  <div>
                    <span className="font-medium text-gray-700 group-hover:text-blue-600 block">
                      {topic.tag}
                    </span>
                    <span className="text-xs text-gray-400">{topic.posts} posts</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
                  <FontAwesomeIcon icon={faArrowTrendUp} />
                  <span>{topic.change}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-2xl shadow-lg p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-800">Upcoming Events</h4>
          <a href="#" className="text-xs text-blue-500 font-medium hover:text-blue-600">
            See All
          </a>
        </div>
        
        <div className="space-y-3">
          {upcomingEvents.map((event, index) => (
            <div
              key={index}
              className="p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-start gap-3">
                <div className="size-14 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-2xl">
                  {event.image}
                </div>
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors duration-200">
                    {event.title}
                  </h5>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {event.date} at {event.time}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex -space-x-1">
                      {[1, 2, 3].map((_, i) => (
                        <div key={i} className="size-5 rounded-full bg-gray-200 border border-white"></div>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">+{event.attendees} going</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sponsored Section */}
      <div className="bg-white rounded-2xl shadow-lg p-5 mb-4 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Sponsored
          </h4>
          <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer">
            <FontAwesomeIcon icon={faEllipsisH} className="text-sm" />
          </button>
        </div>
        
        <div className="space-y-4">
          {/* Ad Card */}
          <a href="#" className="block group">
            <div className="relative rounded-xl overflow-hidden mb-3">
              <div className="w-full h-36 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="block text-3xl font-bold mb-1">Premium Pro</span>
                  <span className="text-sm opacity-80">Unlock All Features</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200"></div>
              <div className="absolute top-2 right-2 px-2 py-1 bg-black/30 backdrop-blur-sm rounded-lg text-white text-xs">
                Ad
              </div>
            </div>
            <h5 className="font-semibold text-gray-800 group-hover:text-blue-500 transition-colors duration-200">
              Upgrade to Premium Today
            </h5>
            <p className="text-xs text-gray-500 mt-0.5">premium.socialapp.com</p>
          </a>
        </div>
      </div>

      {/* Active Contacts */}
      <div className="bg-white rounded-2xl shadow-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-800">Active Contacts</h4>
          <div className="flex items-center gap-2">
            <button className="size-8 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 flex items-center justify-center transition-all duration-200 cursor-pointer">
              <FontAwesomeIcon icon={faVideo} className="text-sm" />
            </button>
            <button className="size-8 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 flex items-center justify-center transition-all duration-200 cursor-pointer">
              <FontAwesomeIcon icon={faSearch} className="text-sm" />
            </button>
          </div>
        </div>
        
        <ul className="space-y-1">
          {activeContacts.map((contact, index) => (
            <li
              key={index}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-all duration-200 cursor-pointer group"
            >
              <div className="relative">
                <img
                  src="https://linked-posts.routemisr.com/uploads/default-profile.png"
                  alt={contact.name}
                  className="size-11 rounded-full"
                />
                <span className={`absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-white ${
                  contact.status === 'online' 
                    ? 'bg-green-500' 
                    : contact.status === 'away' 
                    ? 'bg-yellow-500' 
                    : 'bg-gray-400'
                }`}></span>
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="font-medium text-gray-800 text-sm truncate">{contact.name}</h5>
                <p className={`text-xs ${
                  contact.status === 'online' 
                    ? 'text-green-500' 
                    : 'text-gray-400'
                }`}>
                  {contact.lastActive}
                </p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button className="size-8 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 flex items-center justify-center transition-all duration-200">
                  <FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
                </button>
                <button className="size-8 rounded-full text-gray-400 hover:text-green-500 hover:bg-green-50 flex items-center justify-center transition-all duration-200">
                  <FontAwesomeIcon icon={faPhone} className="text-sm" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
