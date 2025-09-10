import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Desktop Navbar */}
      <div
        className="z-20 fixed top-4 left-0 right-0 hidden md:flex h-14 md:h-16 lg:h-14 mx-4 md:mx-24 lg:mx-40 rounded-full items-center justify-center gap-5 md:gap-14 lg:gap-10"
        style={{ backgroundColor: "#2D232E" }}
      >
        <Link
          to="/"
          className="font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl"
          style={{ color: "#F1F0EA" }}
        >
          Home
        </Link>
        <Link
          to="/academics"
          className="font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl"
          style={{ color: "#F1F0EA" }}
        >
          Academics
        </Link>
        <Link
          to="/research"
          className="font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl"
          style={{ color: "#F1F0EA" }}
        >
          Research
        </Link>
        <Link
          to="/projects"
          className="font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl"
          style={{ color: "#F1F0EA" }}
        >
          Projects
        </Link>
        
        
        <Link
          to="/work"
          className="font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl"
          style={{ color: "#F1F0EA" }}
        >
          Work Experience
        </Link>
        <Link
          to="/extra"
          className="font-montserrat hover:opacity-80 transition text-sm md:text-lg lg:text-xl"
          style={{ color: "#F1F0EA" }}
        >
          Extra Curricular & Awards
        </Link>
      </div>

      {/* Mobile Navbar Button */}
      <div className="z-30 fixed top-4 left-4 md:hidden">
        <button onClick={toggleMenu} style={{ color: "#2D232E" }}>
          <Menu size={32} />
        </button>
      </div>

      {/* Mobile Fullscreen Menu */}
      {menuOpen && (
        <div
          className="z-40 fixed inset-0 flex flex-col items-center justify-center"
          style={{ backgroundColor: "#2D232E", color: "#F1F0EA" }}
        >
          <button
            onClick={toggleMenu}
            className="absolute top-6 right-6"
            style={{ color: "#F1F0EA" }}
          >
            <X size={36} />
          </button>
          <nav className="flex flex-col gap-8 text-2xl font-montserrat">
            <Link to="/" onClick={toggleMenu} className="hover:opacity-80">
              Home
            </Link>
            <Link to="/academics" onClick={toggleMenu} className="hover:opacity-80">
              Academics
            </Link>
              <Link to="/research" onClick={toggleMenu} className="hover:opacity-80">
              Research
            </Link>
            <Link to="/projects" onClick={toggleMenu} className="hover:opacity-80">
              Projects
            </Link>
          
            
            <Link to="/work" onClick={toggleMenu} className="hover:opacity-80">
              Work Experience
            </Link>
            <Link to="/extra" onClick={toggleMenu} className="hover:opacity-80">
              Extra Curricular & Awards
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}

export default Navbar;
