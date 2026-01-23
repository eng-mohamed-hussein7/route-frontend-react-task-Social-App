import Home from "./pages/Home/Home";
import Signup from "./pages/Signup/Signup";
import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./pages/Login/Login";
import { Bounce, ToastContainer } from "react-toastify";
import AuthProvider from "./context/Auth.context";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import AuthRoute from "./components/AuthRoute/AuthRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostDetails from "./pages/PostDetails/PostDetails";
import UserInfoProvider from "./context/userInfo.context";
import Profile from "./pages/Profile/Profile";
import NotFound from "./pages/NotFound/NotFound";
import Settings from "./pages/Settings/Settings";

const queryClient = new QueryClient();
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      ),
    },
    {
      path: "/post/:id",
      element: (
        <ProtectedRoute>
          <PostDetails />
        </ProtectedRoute>
      ),
    },
    {
      path: "/profile/:id",
      element: (
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      ),
    },
    {
      path: "/settings",
      element: (
        <ProtectedRoute>
          <Settings />
        </ProtectedRoute>
      ),
    },
    {
      path: "/signup",
      element: (
        <AuthRoute>
          <Signup />
        </AuthRoute>
      ),
    },
    {
      path: "/login",
      element: (
        <AuthRoute>
          <Login />
        </AuthRoute>
      ),
    },
    {
      path: "/*",
      element: <NotFound />,
    },
  ]);
  return (
    <>
      <AuthProvider>
        <UserInfoProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router}></RouterProvider>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
              transition={Bounce}
            />
          </QueryClientProvider>
        </UserInfoProvider>
      </AuthProvider>
    </>
  );
}

export default App;
