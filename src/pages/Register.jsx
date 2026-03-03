import { useState } from "react";
import API from "../services/api";

function Register() {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await API.post("/users", {
        username,
        bio,
      });

      setMessage("✅ User Created Successfully!");
      console.log("Created User:", res.data);

      // Store user in localStorage (temporary demo login)
      localStorage.setItem("user", JSON.stringify(res.data));

      // Clear form
      setUsername("");
      setBio("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Error creating user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create User</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="text"
          placeholder="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create User"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;