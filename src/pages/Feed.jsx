import { useEffect, useState } from "react";
import API from "../services/api";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [loading, setLoading] = useState(true);

  // Get backend base URL (remove /api)
  const BASE_URL = import.meta.env.VITE_API_URL.replace("/api", "");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("FETCH POSTS ERROR:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      await API.put(`/posts/${postId}/like`);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        background: "#fafafa",
        minHeight: "100vh",
        paddingTop: "40px",
      }}
    >
      {posts
        .filter((post) => post.imageUrl && post.imageUrl !== "")
        .map((post) => (
          <div
            key={post._id}
            style={{
              background: "#fff",
              width: "470px",
              margin: "30px auto",
              borderRadius: "8px",
              border: "1px solid #ddd",
              overflow: "hidden",
            }}
          >
            {/* HEADER */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px",
                fontWeight: "600",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#ccc",
                  marginRight: "10px",
                }}
              />
              {post.user?.username}
            </div>

            {/* IMAGE FIXED HERE */}
            <img
              src={`${BASE_URL}/uploads/${post.imageUrl}`}
              alt="post"
              style={{
                width: "100%",
                maxHeight: "600px",
                objectFit: "cover",
                display: "block",
              }}
            />

            {/* ACTIONS */}
            <div style={{ padding: "12px" }}>
              <div
                style={{
                  fontSize: "18px",
                  cursor: "pointer",
                  marginBottom: "8px",
                }}
                onClick={() => handleLike(post._id)}
              >
                ❤️ {post.likes?.length || 0}
              </div>

              {/* CAPTION */}
              <div style={{ marginBottom: "10px" }}>
                <strong>{post.user?.username}</strong> {post.caption}
              </div>

              {/* COMMENT INPUT */}
              <div
                style={{
                  borderTop: "1px solid #eee",
                  paddingTop: "10px",
                }}
              >
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText[post._id] || ""}
                  onChange={(e) =>
                    setCommentText({
                      ...commentText,
                      [post._id]: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    border: "none",
                    outline: "none",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}

export default Feed;