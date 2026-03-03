import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function CreateStory() {
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/stories", { imageUrl });
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Create Story</h2>
      <input
        type="text"
        placeholder="Paste image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        style={{ padding: "8px", width: "300px" }}
      />
      <br /><br />
      <button onClick={handleSubmit}>Upload</button>
    </div>
  );
}

export default CreateStory;