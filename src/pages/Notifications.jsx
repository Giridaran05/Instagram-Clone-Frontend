import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/api/notifications");

      // ✅ Handle both response formats safely
      if (Array.isArray(res.data)) {
        setNotifications(res.data);
      } else if (Array.isArray(res.data.notifications)) {
        setNotifications(res.data.notifications);
      } else {
        setNotifications([]);
      }
    } catch (err) {
      console.log("NOTIFICATIONS ERROR:", err);
      setNotifications([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notifications</h2>

      {Array.isArray(notifications) && notifications.length > 0 ? (
        notifications.map((notification) => (
          <div
            key={notification._id}
            style={{
              padding: "10px",
              borderBottom: "1px solid #eee",
            }}
          >
            {notification.message}
          </div>
        ))
      ) : (
        <p>No notifications available</p>
      )}
    </div>
  );
}

export default Notifications;