import React from 'react'
import './navbar.css'
import logo from '../../assets/logo1.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <nav class="navbar">
        <div class="logo">
            <img src={logo} alt=""/>
        </div>

        <h1 class="a">TestNest</h1>

        <ul>
            <li>
               <Link to='/'>Home</Link>
            </li>
            <li>
              <Link to='/about'>About</Link>
            </li>
            <li>
              <Link to='/contact'>Contact</Link>
            </li>
            <li>
              <Link to='/services'>Services</Link>
            </li>
        </ul>
        
    </nav>
    </>
  )
}

export default Navbar
