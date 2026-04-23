import React from 'react'
import { Link } from 'react-router-dom'
import Signup from '../Pages/Signup'
import Login from '../Pages/Login'

const Header = () => {
  return (
    <>
    
    <Link to='/signup'>SignUp</Link> <br /> <br />
    <Link to='/login'>Login</Link>

    </>
  )
}

export default Header
