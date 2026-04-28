# 📱 Social App

A full-featured social media platform built with **React 19** and **Vite**, featuring real-time post feeds, user authentication, profile management, and interactive commenting — all powered by a RESTful API.

---

## ✨ Features

### 🔐 Authentication & Security
- **User Registration** — Sign up with name, email, password, date of birth & gender with full client-side validation
- **User Login** — Token-based authentication with persistent sessions via `localStorage`
- **Protected Routes** — Authenticated-only access to the main app; unauthenticated users are redirected to login
- **Auth Guard** — Prevents logged-in users from accessing login/signup pages
- **Change Password** — Secure password update from the settings page

### 📝 Posts
- **Create Post** — Compose text posts with optional image upload (supports JPEG, PNG, GIF, WebP — up to 5 MB)
- **Image Preview** — Real-time image preview before publishing, with option to remove
- **Post Feed** — Browse all posts with author info, timestamps, and engagement stats
- **Post Detail View** — Dedicated page for individual posts with full comment threads
- **Edit Post** — Update your own posts via an inline edit modal
- **Delete Post** — Remove your own posts with a SweetAlert2 confirmation dialog

### 💬 Comments
- **Add Comments** — Comment on any post with instant feedback
- **Edit Comments** — Modify your own comments
- **Delete Comments** — Remove your own comments with confirmation
- **Comment Count** — Live comment count displayed on each post card

### 👤 User Profile
- **Profile Page** — View user details (name, email, gender, date of birth, join date) with all their posts
- **Profile Photo Upload** — Update your avatar with image validation and live preview
- **Save / Cancel** — Confirm or discard photo changes before submitting

### 🎨 UI / UX
- **Responsive Design** — Fully responsive layout with a dedicated mobile navbar (slide-out menu & bottom navigation bar)
- **Skeleton Loading** — Animated skeleton placeholders while content is being fetched
- **Loading Screen** — Full-page spinner for route-level transitions
- **Toast Notifications** — Non-blocking success and error feedback via React Toastify
- **Confirmation Dialogs** — SweetAlert2 modals for destructive actions (delete post/comment)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 |
| **Build Tool** | Vite 7 |
| **Routing** | React Router v7 |
| **State Management** | React Context API |
| **Server State** | TanStack React Query v5 |
| **HTTP Client** | Axios |
| **Form Handling** | Formik + Yup |
| **Styling** | Tailwind CSS v4 |
| **Icons** | Font Awesome (React) |
| **Notifications** | React Toastify |
| **Dialogs** | SweetAlert2 |
| **Font** | Cairo (Variable) |

---

## 📁 Project Structure

```
social-app/
├── public/
├── src/
│   ├── assets/                  # Static images (avatars, backgrounds)
│   ├── components/
│   │   ├── ActionsList/         # Edit & Delete action dropdown
│   │   ├── AuthComponents/      # AuthHero, LoginForm, SignupForm
│   │   ├── AuthRoute/           # Guard: redirect if authenticated
│   │   ├── CommentCard/         # Single comment display
│   │   ├── CommentForm/         # Comment input form
│   │   ├── Comments/            # Comment list with add-comment
│   │   ├── EditModal/           # Modal wrapper for editing posts/comments
│   │   ├── Feed/                # Post feed container
│   │   ├── Layout/              # App shell (Navbar + Sidebar + Content)
│   │   ├── LoadingScreen/       # Full-page loading spinner
│   │   ├── Navbar/              # Mobile-responsive navigation bar
│   │   ├── PostCard/            # Individual post with reactions & comments
│   │   ├── PostUpload/          # Create-a-post composer with image upload
│   │   ├── ProfileInfo/         # User profile details & photo upload
│   │   ├── ProtectedRoute/      # Guard: redirect if not authenticated
│   │   ├── Sidebar/             # Desktop sidebar navigation
│   │   ├── Skeleton/            # Skeleton loading placeholders
│   │   ├── SocialButtons/       # Social login buttons (UI)
│   │   ├── UpdateComment/       # Edit comment form
│   │   ├── UpdatePost/          # Edit post form
│   │   └── ui/                  # Reusable primitives (FormField, Divider)
│   ├── context/
│   │   ├── Auth.context.jsx     # Authentication token provider
│   │   └── userInfo.context.jsx # Logged-in user info provider
│   ├── hooks/
│   │   ├── usePosts.jsx         # Fetch all posts (React Query)
│   │   └── useUserPosts.js      # Fetch posts by user ID
│   ├── pages/
│   │   ├── Home/                # Main feed page
│   │   ├── Login/               # Login page
│   │   ├── Signup/              # Registration page
│   │   ├── PostDetails/         # Single post detail page
│   │   ├── Profile/             # User profile page
│   │   ├── Settings/            # Change password page
│   │   └── NotFound/            # 404 page
│   ├── App.jsx                  # Root component with router config
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/eng-mohamed-hussein7/route-frontend-react-task-Social-App.git

# Navigate to the project directory
cd route-frontend-react-task-Social-App

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔗 API

This app consumes the **Route Linked Posts API**:

```
Base URL: https://linked-posts.routemisr.com
```

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/users/signup` | Register a new user |
| `POST` | `/users/signin` | Authenticate a user |
| `GET` | `/users/profile-data` | Get logged-in user profile |
| `PUT` | `/users/upload-photo` | Upload profile photo |
| `PATCH` | `/users/change-password` | Change password |
| `GET` | `/posts` | Get all posts |
| `POST` | `/posts` | Create a new post |
| `PUT` | `/posts/:id` | Update a post |
| `DELETE` | `/posts/:id` | Delete a post |
| `GET` | `/users/:id/posts` | Get posts by user |
| `POST` | `/comments` | Add a comment |
| `PUT` | `/comments/:id` | Update a comment |
| `DELETE` | `/comments/:id` | Delete a comment |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
