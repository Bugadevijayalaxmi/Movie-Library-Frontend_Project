import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onSearch }) => {
  

  return (
    <nav className="navbar">
     <li> <a href="🎬" className="logo">MovieLibrary🎬</a></li>
      <div className='Navbar'>
      <ul >
        <li><a href="home">Home</a></li>
        <li><a href="mylist">My List</a></li>
      </ul>
      </div>
      {/* <div className="right">
        <a href="profile">Profile</a>
      </div> */}
     
    </nav>
  );
};

export default Navbar;
