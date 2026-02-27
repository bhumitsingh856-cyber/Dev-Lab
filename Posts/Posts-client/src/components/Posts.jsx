import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { IoIosSend } from "react-icons/io";
import { FaMessage } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";
import { AiFillLike, AiFillDislike } from "react-icons/ai";
const Posts = () => {
  const [user, setUser] = useState("");
  const [post, setPost] = useState(""); // state for textarea
  const [dbpost, setDbpost] = useState([]);
  const [file, setFile] = useState(null);
  const [profile, setProfile] = useState({});
  const load = async () => {
    let api = await axios.get("http://localhost:3000/posts");
    setDbpost(api.data.reverse());
    let api2 = await axios.get("http://localhost:3000/profilepic", {
      withCredentials: true,
    });
    setProfile(api2.data);
  };
  useEffect(() => {
    load();
  }, []);
  const navigate = useNavigate();
  const checkLogin = async () => {
    const res = await axios.get("http://localhost:3000/valid", {
      withCredentials: true,
    });
    setUser(res.data.username);
    if (!res.data.success) {
      alert("Please login first");
      navigate("/login");
    }
  };
  useEffect(() => {
    checkLogin();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!post.trim()) {
      alert("Post cannot be empty!");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:3000/posts",
        { content: post, user: user },
        { withCredentials: true }
      );
      load();
      setPost(""); // clear textarea
    } catch (err) {
      console.error("Error submitting post:", err);
    }
  };
  // utils/formatDate.js
  function formatDate(isoString) {
    if (!isoString) return "";
    const dateObj = new Date(isoString);

    // Example: "Dec 2, 2025 • 11:08 PM"
    return dateObj.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  }
  const like = async (id) => {
    const l = await axios.post(
      `http://localhost:3000/like/${id}`,
      {},
      { withCredentials: true }
    );
    const { liked, likes } = l.data;
    setDbpost((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, likedByUser: liked, likes: likes } : p
      )
    );
    console.log(dbpost);
    
  };
  const edit = (e) => {
    navigate("/editpost", {
      state: {
        content: e.content,
        id: e._id,
      },
    });
  };

  const deletePost = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/delete/${id}`, {
        withCredentials: true,
      });
      alert("Post deleted!");
      load();
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };
  const LogOut = async () => {
    const req = await axios.get("http://localhost:3000/logout", {
      withCredentials: true,
    });
    navigate("/login");
  };
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post("http://localhost:3000/upload", formData, {
        withCredentials: true,
      });
      setProfile(res.data);

      alert("File uploaded successfully!");
      setFile(null); // Clear the selected file
    } catch (err) {
      console.error("Error uploading file:", err);
      alert("Failed to upload file.");
    }
    load();
  };
  return (
    <div className=" w-full  bg-zinc-800   text-white">
      <div className="flex justify-center gap-10 p-10 min-h-screen box-border">
        <div className="flex flex-col gap-6 max-w-xl  w-full">
          <nav className="bg-linear-to-r w-full flex justify-between p-4 from-blue-800 via-green-400 rounded-2xl to-green-800 text-xl font-bold">
            <span>Date</span>
            <span className="flex items-center gap-2 text- text-[#043200]">
              <FaUser />
              {user}
            </span>
            <button
              onClick={LogOut}
              className="cursor-pointer flex text-[#ffffff] hover:text-red-500 duration-150 hover:scale-95 items-center gap-2"
            >
              LogOut
              <LuLogOut />
            </button>
          </nav>
          <div>
            <img
              className="h-20 w-20 rounded-full object-cover"
              src={profile.url || "http://localhost:3000/uploads/user.png"}
              alt="Profile"
            />
          </div>
          <h1 className="text-4xl font-semibold">
            Hey There...{" "}
            <span className="text-2xl text-yellow-500 font-bold">
              {user} ✌️
            </span>
          </h1>
          <form
            encType="multipart/form-data"
            onSubmit={handleSubmit}
            className="bg-zinc-700 p-6 rounded-xl shadow-lg flex flex-col gap-4"
          >
            <label
              htmlFor="post"
              className="text-lg flex items-center font-medium text-gray-200"
            >
              Create a new post
              <FaMessage className="ml-2" />
            </label>
            <div className="flex gap-2">
              <input
                className="bg-zinc-800 text-white rounded-xl p-3"
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button
                type="button"
                onClick={handleUpload}
                className="bg-green-600 hover:bg-green-700 font-bold p-2 rounded-xl"
              >
                Upload
              </button>
            </div>
            <textarea
              id="post"
              name="post"
              value={post}
              onChange={(e) => setPost(e.target.value)}
              placeholder="Type content here..."
              className="resize-none border-2 border-gray-500 rounded-xl p-3 w-full h-32 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            />
            <button
              type="submit"
              className="bg-yellow-500 cursor-pointer flex items-center justify-center text-black font-semibold py-2 px-4 rounded-lg hover:bg-yellow-400 transition-colors"
            >
              Submit Post
              <IoIosSend className="text-xl ml-2 " />
            </button>
          </form>
        </div>
        <div
          className="h-[calc(100vh-100px)] text-gray-500 w-0.5 bg-gray-600  
         border"
        ></div>
        <div className="overflow-y-auto max-h-[calc(100vh-100px)] w-full pr-2">
          <div className="flex flex-col gap-5 w-full">
            {dbpost.map((e) => (
              <div
                key={e.date}
                className="bg-gradient-r from-zinc-700 to-zinc-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow border border-zinc-600"
              >
                <div>
                  <div>
                    <h1 className="mb-4 text-blue-400 font-bold text-lg flex gap-3 items-center">
                      <img
                        className="h-10 w-10 rounded-full object-cover"
                        src={e.user.profilepic}
                        alt="Profile"
                      />
                      {console.log(e.profilepic)}@{e.user.username}
                    </h1>
                    <div className="mb-6 text-gray-100 wrap-break-word leading-relaxed">
                      {e.content}
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex gap-3">
                        <button
                          onClick={() => like(e._id)}
                          className="bg-yellow-500 cursor-pointer hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
                        >
                          {e.likedByUser ? ( 
                            <>
                              <AiFillDislike className="animate-bounce" />
                              <span>Unlike ({e.likes || 0})</span>
                            </>
                          ) : (
                            <>
                              <AiFillLike className="animate-bounce" />
                              <span>Like ({e.likes || 0})</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => edit(e)}
                          className={`${
                            e.user.username === user
                              ? "bg-blue-600 cursor-not-allowed"
                              : "hidden"
                          } cursor-pointer text-white font-semibold py-2 px-4 rounded-lg transition-colorshover:bg-red-900"`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deletePost(e._id)}
                          className={`${
                            e.user.username === user
                              ? "bg-red-600 cursor-not-allowed"
                              : "hidden"
                          } cursor-pointer text-white font-semibold py-2 px-4 rounded-lg transition-colorshover:bg-red-900"`}
                        >
                          Delete
                        </button>
                      </div>
                      <small className="text-gray-400 text-sm">
                        {formatDate(e.date)}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Posts;
