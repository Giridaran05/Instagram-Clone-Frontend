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

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {/* 🔥 Show navbar on all pages except login/register */}
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/story" element={<CreateStory />} />
      </Routes>
    </>
  );
}

export default App;