import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div
      className="z-20 fixed top-4 left-0 right-0 h-14 md:h-16 lg:h-14 mx-4 md:mx-24 lg:mx-56 rounded-full flex items-center justify-center gap-5 md:gap-14 lg:gap-15"
      style={{ backgroundColor: '#2D232E' }}
    >
      <Link to="/" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl" style={{color: "#F1F0EA"}}>Home</Link>
      <Link to="/projects" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl" style={{color: "#F1F0EA"}}>Research & Projects</Link>
      <Link to="/academics" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl" style={{color: "#F1F0EA"}}>Academics</Link>
      <Link to="/extra" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl" style={{color: "#F1F0EA"}}>Extra Curricular & Awards</Link>
      <Link to="/work" className="text-[#F1F0EA] font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl" style={{color: "#F1F0EA"}}>Work experience</Link>
    </div>
  )
}

export default Navbar
