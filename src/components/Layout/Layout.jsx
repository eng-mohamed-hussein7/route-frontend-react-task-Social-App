import MobileNavbar from "../Navbar/MobileNavbar";
import LeftSidebar from "../Sidebar/LeftSidebar";
import RightSidebar from "../Sidebar/RightSidebar";

export default function Layout({ children }) {
  return (
    <>
      {/* Mobile Navigation - Only visible on mobile/tablet */}
      <MobileNavbar />

      <div className="container mx-auto flex min-h-screen bg-gray-100">
        {/* Left Sidebar - Hidden on mobile/tablet, visible on large screens */}
        <div className="hidden lg:block">
          <LeftSidebar />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 pb-20 lg:pb-0">{children}</main>

        {/* Right Sidebar - Hidden on mobile/tablet/small desktop, visible on xl screens */}
        <div className="hidden xl:block">
          <RightSidebar />
        </div>
      </div>
    </>
  );
}
