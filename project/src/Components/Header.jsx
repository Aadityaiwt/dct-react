import React from 'react'
import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import './CSS/Header.css'

const Header = () => {
  return (
    <>
    
    <div className="header-outer">
      <div className="header-logo">
        {/* <img src={logo} alt="logo" /> */}
        <img src="../public/Images/logo.png" alt="logo" />
      </div>
      <div className="header-menu">
        <ul>
          <li><NavLink to='/'>Home</NavLink></li>
          <li><NavLink to='/about'>About</NavLink></li>
          <li><NavLink to='/contact'>Contact</NavLink></li>
          <li><NavLink to='/products'>Products</NavLink></li>
        </ul>
      </div>
      
    </div>
    
    </>
  )
}

export default Header
