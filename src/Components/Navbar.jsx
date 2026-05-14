import React from 'react'
import KFCLogo from "../images/KFCLogo.png"

const Navbar = () => {
  return (
    <div className="navbar">
        <img src={KFCLogo} alt="" />
        <ul>
            <li>MENU</li>
            <li>LOCATION</li>
            <li>ABOUT</li>
            <li>CONTACT</li>
        </ul>        
        <button className="btn1">LOGIN</button>
        
    </div>
    
  )
}

export default Navbar