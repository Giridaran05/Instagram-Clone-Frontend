import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;

  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await API.get(`/notifications/${userId}`);
      setNotifications(res.data);
    };

    fetchNotifications();
  }, []);

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h2>Notifications</h2>

      {notifications.map((n) => (
        <div
          key={n._id}
          style={{
            padding: "10px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <strong>{n.sender?.username}</strong>{" "}
          {n.type === "like" && "liked your post"}
          {n.type === "comment" && "commented on your post"}
          {n.type === "follow" && "started following you"}
        </div>
      ))}
    </div>
  );
}

export default Notifications;