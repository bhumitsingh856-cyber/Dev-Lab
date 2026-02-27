import React from "react";
import Home from "./components/home";
import Login from "./components/Login";
import EditPost from "./components/EditPost";
import Signup from "./components/Signup";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Posts from "./components/posts";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home/>,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path:'/posts',
      element:<Posts/>
    },
    {
      path:'/editpost',
      element:<EditPost/>
    }
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
