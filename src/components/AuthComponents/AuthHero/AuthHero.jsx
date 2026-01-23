import {
  faMessage,
  faPeopleGroup,
  faHeart,
  faStar,
  faImage,
  faBell,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, Links } from "react-router";
import avatar from "../../../assets/avatar.jpg";
import background from "../../../assets/bg-signup.jpg";
export default function AuthHero() {
  const features = [
    {
      icon: faMessage,
      iconColor: "text-green-300 bg-teal-400/20",
      title: "Real-time Chat",
      description: "Instant messaging",
    },
    {
      icon: faImage,
      iconColor: "text-blue-100 bg-blue-400/20",
      title: "Share Media",
      description: "Photos & videos",
    },
    {
      icon: faBell,
      iconColor: "text-pink-100 bg-pink-400/20",
      title: "Smart Alerts",
      description: "Stay updated",
    },
    {
      icon: faPeopleGroup,
      iconColor: "text-green-300 bg-teal-400/20",
      title: "Communities",
      description: "Find your tribe",
    },
  ];

  const status = [
    {
      icon: faPeopleGroup,
      value: "2M+",
      lable: "Active Users",
      colors: "text-teal-400",
    },
    {
      icon: faHeart,
      value: "10M+",
      lable: "Posts Shared",
      colors: "text-red-500",
    },
    {
      icon: faMessage,
      value: "50M+",
      lable: "Messages Sent",
      colors: "text-green-200",
    },
  ];

  return (
    <section
      className="hero-section text-white min-h-screen bg-center bg-cover flex flex-col justify-between p-10 hidden lg:block"
      style={{
        backgroundImage: `linear-gradient(#1447e6cc, #1447e6cc), url(${background})`,
      }}
    >
      <header>
        <Link to="/">
          <h1 className="flex gap-3 items-center">
            <span className="size-10 text-lg font-bold flex justify-center items-center bg-white/40 border border-white/50 rounded-xl">
              S
            </span>
            <span className="text-2xl font-bold">SocialHub</span>
          </h1>
        </Link>
      </header>
      <section className="space-y-6">
        <div className="content">
          <h2 className="text-5xl font-bold max-w-96">
            Connect with
            <span className="pb-4 bg-linear-to-r from-cyan-300 to-cyan-100 bg-clip-text text-transparent">
              amazing people
            </span>
          </h2>
          <p className="max-w-md">
            Join millions of users sharing moments, ideas, and building
            meaningful connections every day.
          </p>
        </div>

        <div className="feature ">
          <ul className="our-feature grid lg:grid-cols-2 gap-4">
            {features.map((feature,index) => (
              <li key={index} className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 hover:scale-102 transition-transform duration-200">
                <div
                  className={`icon flex justify-center items-center size-10 rounded-xl ${feature.iconColor}`}
                >
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <div className="card-body">
                  <h4>{feature.title}</h4>
                  <span>{feature.description}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="flex items-center gap-5">
            {status.map((statu,index) => (
              <li key={index}>
                <div className={`icon flex items-center gap-2 `}>
                  <FontAwesomeIcon
                    icon={statu.icon}
                    className={`${statu.colors}`}
                  />
                  <span className="text-2xl font-bold">{statu.value}</span>
                </div>
                <p>{statu.lable}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <figure className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-4 space-y-4 hover:bg-white/25 transition-colors duration-200">
        <div className="rating text-yellow-300">
          {[...Array(5)].map((_,i) => (
            <FontAwesomeIcon icon={faStar} key={i} className="hover:scale-110 transition-transform duration-200"/>
          ))}
        </div>

        <blockquote>
          <p className="text-lg italic">
            "SocialHub has completely changed how I connect with friends and
            discover new communities. The experience is seamless!"
          </p>
        </blockquote>

        <figcaption className="author flex items-center gap-3">
          <img src={avatar} className="size-12 rounded-circle" alt="avatar" />

          <div className="info flex flex-col ">
            <cite>Alex Johnson</cite>
            <span className="text-sm text-gray-300">Product Designer</span>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
