import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div
      className="fixed top-4 left-0 right-0 h-16 mx-8 md:mx-32 lg:mx-64 rounded-full flex items-center justify-center gap-8 md:gap-16 lg:gap-24"
      style={{ backgroundColor: '#2D232E' }}
    >
      <Link to="/" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg" style={{color: "#F1F0EA"}}>Home</Link>
      <Link to="/about" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg" style={{color: "#F1F0EA"}}>About</Link>
      <Link to="/projects" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg" style={{color: "#F1F0EA"}}>Projects</Link>
      <Link to="/contact" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg" style={{color: "#F1F0EA"}}>Contact</Link>
    </div>
  )
}

export default Navbar
