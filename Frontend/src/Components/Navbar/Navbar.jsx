import React from 'react'
import "./navbar.css"

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='icon'>
            <h1 className='colored-text'>Homeshield</h1>
        </div>
        <div className='navbar-options'>
            <div className='navbar-item'>
                <a href="/">
                    Home
                </a>
                
            </div>
            <div className='navbar-item'>
                <a href="/dashboard">
                    Dashboard
                </a>
                
            </div>
            <div className='navbar-item'>
                <a href="/face-recognition">
                    Face Recognition
                </a>
                
            </div>
            <div className='navbar-item'>
                <a href="/about-us">
                    About Us
                </a>
                
            </div>
            <div className='navbar-item'>
                <a href="/insights">
                    Insights
                </a>
                
            </div>
        </div>
    </div>

  )
}

export default Navbar