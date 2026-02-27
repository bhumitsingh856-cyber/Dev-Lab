import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
const Logout = () => {
    const navigate=useNavigate();
    const out=async()=>{
       try{
        const res = await axios.get("http://localhost:3000/logout", {
        withCredentials: true})
        navigate("/login");
      }catch(e){
            console.log(e);
        }
    }
    const handleclick=()=>{
        out();   
    }
  return (
    <button onClick={handleclick}>Logout</button>
  )
}

export default Logout
