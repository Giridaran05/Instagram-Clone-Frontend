import { useEffect, useState } from "react";
import API from "../services/api";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (err) {
      console.log("FETCH POSTS ERROR:", err);
    }
  };

  // ❤️ LIKE
  const handleLike = async (postId) => {
    try {
      await API.put(`/posts/${postId}/like`);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // 💬 COMMENT
  const handleComment = async (postId) => {
    try {
      await API.put(`/posts/${postId}/comment`, {
        text: commentText[postId],
      });

      setCommentText({
        ...commentText,
        [postId]: "",
      });

      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        background: "#fafafa",
        minHeight: "100vh",
        paddingTop: "20px",
      }}
    >
      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            background: "#fff",
            width: "500px",
            margin: "20px auto",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
            overflow: "hidden",
          }}
        >
          {/* USER HEADER */}
          <div
            style={{
              padding: "12px",
              display: "flex",
              alignItems: "center",
              fontWeight: "600",
            }}
          >
            <div
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                background: "#ccc",
                marginRight: "10px",
              }}
            />
            {post.user?.username}
          </div>

          {/* IMAGE */}
          {post.imageUrl && (
            <div style={{ width: "100%", height: "400px" }}>
              <img
                src={`${import.meta.env.VITE_API_URL}${post.imageUrl}`}
                alt="post"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {/* ACTIONS */}
          <div style={{ padding: "12px" }}>
            <button
              onClick={() => handleLike(post._id)}
              style={{
                border: "none",
                background: "none",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ❤️ {post.likes?.length || 0}
            </button>

            {/* CAPTION */}
            <p style={{ marginTop: "8px" }}>
              <strong>{post.user?.username}</strong> {post.caption}
            </p>

            {/* COMMENTS LIST */}
            {post.comments?.map((comment, index) => (
              <div key={index} style={{ fontSize: "14px" }}>
                <strong>
                  {comment.user?.username || "User"}
                </strong>{" "}
                {comment.text}
              </div>
            ))}

            {/* ADD COMMENT */}
            <div
              style={{
                marginTop: "10px",
                display: "flex",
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
                  flex: 1,
                  border: "none",
                  outline: "none",
                }}
              />
              <button
                onClick={() => handleComment(post._id)}
                style={{
                  border: "none",
                  background: "none",
                  color: "#0095f6",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Feed;