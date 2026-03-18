import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  return (
    <nav className="bg-sky-800 text-white px-6 py-3 shadow-md">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">
          <img
            src= "https://t4.ftcdn.net/jpg/08/44/82/55/360_F_844825587_MEoU8odal1uKKTjNOoFa0A4yLyZzJ0gG.jpg" alt="hospital logo"
            className="w-15 h-15 rounded-full"
          />
          <h1 className="text-xl font-bold">HMS</h1>
        </div>

       
        <ul className="flex gap-6 font-medium">
          <li className="cursor-pointer hover:text-yellow-400 hover:underline transition duration-300 " onClick={()=>{
            navigate("/")
          }}>Home</li>
         
          <li className="hover:text-yellow-400 cursor-pointer hover:underline transition duration-300 " onClick={()=>{
            navigate("/patients")
          }}>Patients
        </li>
          <li className="cursor-pointer hover:text-yellow-400 hover:underline transition duration-300 ">Doctor</li>
          <li className="cursor-pointer hover:text-yellow-400 hover:underline transition duration-300 ">Contact Us</li>
          <li className="cursor-pointer hover:text-yellow-400 hover:underline transition duration-300 ">Help</li>
        </ul>

    
        <div className="flex items-center gap-3">

          <input
            type="text"
            placeholder="Search doctor..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="px-3 py-1 rounded-full text-black bg-white"/>
        
          <button className="bg-white text-blue-600 rounded-full px-3 py-1 font-semibold">
            Sign In
          </button>

          <button className="bg-blue-800 rounded-full px-3 py-1 font-semibold">
            Sign Up
          </button>

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="profile"
            className="w-8 h-8 rounded-full cursor-pointer"
          />

        </div>

      </div>
    </nav>
  );
}

export default Navbar;