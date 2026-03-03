import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.nav}>
      {/* Left - Logo */}
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>
          Instagram Clone
        </Link>
      </div>

      {/* Center - Navigation */}
      <div style={styles.center}>
        <Link
          to="/"
          style={{
            ...styles.link,
            ...(isActive("/") && styles.active),
          }}
        >
          🏠 Home
        </Link>

        <Link
          to="/create"
          style={{
            ...styles.link,
            ...(isActive("/create") && styles.active),
          }}
        >
          ➕ Create
        </Link>

        <Link
          to="/notifications"
          style={{
            ...styles.link,
            ...(isActive("/notifications") && styles.active),
          }}
        >
          🔔 Notifications
        </Link>

        {user && (
          <Link
            to={`/profile/${user._id}`}
            style={styles.link}
          >
            👤 Profile
          </Link>
        )}
      </div>

      {/* Right - Logout */}
      <div style={styles.right}>
        <button onClick={logout} style={styles.logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 40px",
    borderBottom: "1px solid #dbdbdb",
    background: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  left: {
    flex: 1,
  },
  center: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    gap: "25px",
  },
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-end",
  },
  logo: {
    textDecoration: "none",
    fontSize: "20px",
    fontWeight: "bold",
    color: "black",
  },
  link: {
    textDecoration: "none",
    color: "black",
    fontWeight: "500",
  },
  active: {
    borderBottom: "2px solid black",
    paddingBottom: "3px",
  },
  logout: {
    background: "#0095f6",
    border: "none",
    color: "white",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default Navbar;