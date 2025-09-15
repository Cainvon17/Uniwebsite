import React from 'react'
import './Navbar.css'
import logo from '../../assets/vitlogo1.png'

const Navbar = () => {
  return (
    <>
           
      {/* Main navigation */}
      <nav>
        <div className="navbar-container">
          <div className="logo-section">
            <img src={logo} alt="VIT Logo" />
            {/* Optional: Add university name next to logo */}
            {/* <span className="university-name">VIT University</span> */}
          </div>
          
          <ul>
            <li className="active">Home</li>
            <li>About</li>
            <li>Academics</li>
            <li>Admissions</li>
            <li>Campus Life</li>
          </ul>
          
          {/* Mobile menu button (for future mobile implementation) */}
          <button className="mobile-menu-button" style={{display: 'none'}}>
            ☰
          </button>
        </div>
      </nav>
    </>
  )
}

export default Navbar