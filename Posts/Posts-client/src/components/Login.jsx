import React from "react";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const handlechange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); 
    send();
  };
  const send = async () => {
    try {
      const resp = await axios.post(
        "http://localhost:3000/login",
        formData,
        { withCredentials: true } // 🔥 ADD THIS
      );
      if (resp.data.success) {
        navigate("/posts");
      } else {
        alert("Something went wrong!");
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div className="h-screen w-full bg-zinc-900 text-white">
      <form
        onSubmit={handleSubmit}
        className="flex  border rounded-2xl flex-col w-60 gap-2 p-4"
      >
        <span className="text-3xl font-bold">User Login</span>
        <input
          onChange={handlechange}
          name="username"
          className="border   rounded-md p-2 focus:scale-105 duration-150"
          type="text"
          placeholder="Username"
        />
        <input
          onChange={handlechange}
          name="password"
          className="border   rounded-md p-2 focus:scale-105 duration-150"
          type="password"
          placeholder="Password"
        />
        <input
          onChange={handlechange}
          className="border hover:scale-105 duration-300 rounded-md p-2 bg-blue-400"
          type="submit"
        />
      </form>
    </div>
  );
};

export default Login;
