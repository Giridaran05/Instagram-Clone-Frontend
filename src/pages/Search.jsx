import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function Search() {
  const { tag } = useParams();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await API.get(`/posts/hashtag/${tag}`);
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPosts();
  }, [tag]);

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h2>#{tag}</h2>

      {posts.length === 0 && <p>No posts found.</p>}

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "8px",
            background: "white"
          }}
        >
          <strong>{post.user.username}</strong>
          <p style={{ marginTop: "5px" }}>{post.caption}</p>

          {post.imageUrl && (
            <img
              src={`http://localhost:5000/uploads/${post.imageUrl}`}
              alt=""
              style={{
                width: "100%",
                marginTop: "10px",
                borderRadius: "6px"
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Search;