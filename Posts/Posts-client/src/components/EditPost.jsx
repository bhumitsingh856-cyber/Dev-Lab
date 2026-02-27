import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const EditPost = () => {
  const { state } = useLocation(); // <-- receives data
  const navigate = useNavigate();
  const [post, setPost] = useState(state?.content || ""); // preload content 
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await axios.put(
        `http://localhost:3000/edit/${state.id}`,
        { content: post },  
        { withCredentials: true }
      );

      alert("Post updated!");
      navigate("/posts");
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-700 p-6 rounded-xl flex flex-col gap-4">
      <label className="text-lg font-medium text-gray-200">Update Post</label>

      <textarea
        value={post}
        onChange={(e) => setPost(e.target.value)}
        className="resize-none border-2 border-gray-500 p-3 bg-zinc-800 text-white rounded-xl"
      />
      <button onClick={handleSubmit} className="bg-yellow-500 text-black font-semibold py-2 px-4 rounded-lg">
        Update Post
      </button>
    </form>
  );
};

export default EditPost;
