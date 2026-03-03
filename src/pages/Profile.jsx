import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const res = await API.get(`/users/${id}`);
      setUser(res.data.user || res.data);
      setPosts(res.data.posts || []);
    } catch (err) {
      console.log("PROFILE ERROR:", err.response?.data || err.message);
    }
  };

  if (!user) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "60px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "60px auto",
        padding: "0 20px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "60px",
        }}
      >
        <img
          src={user.profilePic || "https://via.placeholder.com/150"}
          alt="profile"
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <div>
          <h2>{user.username}</h2>

          <div style={{ display: "flex", gap: "40px", margin: "15px 0" }}>
            <span><strong>{posts.length}</strong> posts</span>
            <span><strong>{user.followers?.length || 0}</strong> followers</span>
            <span><strong>{user.following?.length || 0}</strong> following</span>
          </div>

          <button
            style={{
              padding: "6px 16px",
              backgroundColor: "#0095f6",
              border: "none",
              borderRadius: "6px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Follow
          </button>
        </div>
      </div>

      <hr style={{ margin: "50px 0" }} />

      {/* POSTS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "8px",
        }}
      >
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post._id}
              onClick={() => setSelectedPost(post)}
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "1 / 1",
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <img
                src={`http://localhost:5000${post.imageUrl}`}
                alt="post"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ))
        ) : (
          <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
            No posts yet
          </p>
        )}
      </div>

      {/* MODAL */}
      {selectedPost && (
        <div
          onClick={() => setSelectedPost(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={`http://localhost:5000${selectedPost.imageUrl}`}
            alt="post"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default Profile;