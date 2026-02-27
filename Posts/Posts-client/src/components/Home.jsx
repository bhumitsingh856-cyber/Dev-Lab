import React from "react";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div>
      <Link
        to="/login"
        className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded hover:bg-blue-700"
      >
        Login
      </Link>

      <Link
        className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded hover:bg-blue-700"
        to="/signup"
      >
        Sign-Up
      </Link>
    </div>
  );
};

export default Home;
