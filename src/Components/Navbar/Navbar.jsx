import React from 'react'
import { useNavigate } from 'react-router-dom'   //Import useNavigate
import "./Navbar.css"
import logo from "../../assets/assets/logo.png"
import search_icon from "../../assets/assets/search_icon.svg"
import bell_icon from "../../assets/assets/bell_icon.svg"
import profile_img from "../../assets/assets/profile_img.png"
import caret_icon from "../../assets/assets/caret_icon.svg"

const Navbar = () => {
  const navigate = useNavigate();  // initialize navigate

  const handleSignOut = () => {
    // Clear user session (if you have auth state/localStorage)
    localStorage.removeItem("user"); 
    // Redirect to login page
    navigate("/");
  };

  return (
    <div className='navbar'>
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={search_icon} alt="" className='icons'/>
        <p>Aditya</p>
        <img src={bell_icon} alt="" />
        <div className='navbar-profile'>
          <img src={profile_img} alt="" className='profile'/>
          <img src={caret_icon} alt="" className=''/>
          <div className="dropdown">
            <p onClick={handleSignOut} style={{cursor: "pointer"}}>Sign Out</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar