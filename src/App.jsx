import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Feed from "./pages/Feed";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import CreateStory from "./pages/CreateStory";

function App() {
  const location = useLocation();
  const token = localStorage.getItem("token");

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {token && !hideNavbar && <Navbar />}

      <Routes>
        {/* Feed */}
        <Route path="/" element={<Feed />} />
        <Route path="/feed" element={<Feed />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Post */}
        <Route path="/create" element={<CreatePost />} />

        {/* Profile */}
        <Route path="/profile/:id" element={<Profile />} />

        {/* Notifications */}
        <Route path="/notifications" element={<Notifications />} />

        {/* Stories */}
        <Route path="/story" element={<CreateStory />} />
      </Routes>
    </>
  );
}

export default App;