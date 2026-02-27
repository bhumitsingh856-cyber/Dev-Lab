import React from "react";
import { useState } from "react";
import axios from "axios";

const Signup = () => {
  const [res, setRes] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    age: "",
    email: "",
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
    alert("done");
    send();
  };
  const send = async () => {
    try {
      const resp = await axios.post("http://localhost:3000/signup", formData, {
        withCredentials: true,
      });
      setRes(resp.data);
      console.log(res.error);
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div>
      <div className=" w-full bg-zinc-900">
        <div className="text-white">{res.error}</div>
        <form
          onSubmit={handleSubmit}
          className="w-78 rounded-2xl gap-3 p-5 flex flex-col bg-zinc-800 border "
        >
          <span className="text-3xl font-bold text-white text-center">
            User Sign-Up
          </span>
          <input
            className="p-3 outline-none border-2 border-zinc-500 rounded-2xl bg-zinc-800 text-white "
            name="name"
            type="text"
            placeholder="name"
            onChange={handlechange}
          />

          <input
            className="p-3 outline-none border-2 border-zinc-500 rounded-2xl bg-zinc-800 text-white "
            name="username"
            type="text"
            placeholder="username"
            onChange={handlechange}
          />

          <input
            className="p-3 outline-none border-2 border-zinc-500 rounded-2xl bg-zinc-800 text-white "
            name="age"
            type="number"
            placeholder="age"
            onChange={handlechange}
          />

          <input
            className="p-3 outline-none border-2 border-zinc-500 rounded-2xl bg-zinc-800 text-white "
            name="email"
            type="email"
            placeholder="email"
            onChange={handlechange}
          />

          <input
            className="p-3 outline-none border-2 border-zinc-500 rounded-2xl bg-zinc-800 text-white "
            name="password"
            type="password"
            placeholder="password"
            onChange={handlechange}
          />
          <input
            className="p-3 outline-none duration-300 hover:scale-95 border-2 border-zinc-500 rounded-2xl bg-green-500 text-white "
            type="submit"
          />
        </form>
      </div>
    </div>
  );
};

export default Signup;
