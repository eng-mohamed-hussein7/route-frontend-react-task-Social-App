export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center z-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>

      {/* Main Loader Container */}
      <div className="relative flex flex-col items-center gap-8">
        {/* Logo/Brand Section */}
        <div className="relative">
          {/* Outer Ring Animation */}
          <div className="absolute inset-0 rounded-full border-4 border-blue-200 animate-ping opacity-20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-purple-200 animate-ping opacity-20 delay-500"></div>

          {/* Spinning Gradient Ring */}
          <div className="relative size-24 rounded-full p-1 bg-gradient-to-tr from-blue-500 via-purple-500 to-blue-400 animate-spin-slow">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              {/* Inner Logo/Icon */}
              <div className="size-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-200">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            SocialApp
          </h1>
          <p className="text-gray-400 text-sm font-medium animate-pulse">
            Connecting people everywhere
          </p>
        </div>

        {/* Loading Bar */}
        <div className="relative w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden shadow-inner">
          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-400 rounded-full animate-loading-bar"></div>
        </div>

        {/* Loading Dots */}
        <div className="flex items-center gap-2">
          <div
            className="size-2.5 rounded-full bg-blue-500 animate-bounce"
            style={{ animationDelay: "0ms" }}
          ></div>
          <div
            className="size-2.5 rounded-full bg-purple-500 animate-bounce"
            style={{ animationDelay: "150ms" }}
          ></div>
          <div
            className="size-2.5 rounded-full bg-blue-400 animate-bounce"
            style={{ animationDelay: "300ms" }}
          ></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-20 size-3 rounded-full bg-blue-400/50 animate-float"></div>
      <div className="absolute top-40 right-32 size-2 rounded-full bg-purple-400/50 animate-float delay-700"></div>
      <div className="absolute bottom-32 left-40 size-4 rounded-full bg-blue-300/50 animate-float delay-300"></div>
      <div className="absolute bottom-20 right-20 size-2.5 rounded-full bg-purple-300/50 animate-float delay-500"></div>
    </div>
  );
}
