import React from 'react'
import research1 from '../pictures/research1.png'
import research2 from '../pictures/research2.png'

function Research() {
  return (
    <div className="px-6 md:px-16 lg:px-24 py-12">
      {/* Heading */}
      <h1 
        className="text-3xl md:text-4xl font-bold mt-20 text-center" 
        style={{ fontFamily: "Montserrat, sans-serif", color: "#2D232E" }}
      >
        Research
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-10">
        {/* Text Section */}
        <div>
          <h2 
            className="text-xl md:text-2xl font-semibold mb-4"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#2D232E" }}
          >
            Undergraduate Thesis: Design and Performance Analysis of Elliptical Nanorod Array Plasmonic Biosensor
          </h2>

          <p 
            className="text-base leading-relaxed"
            style={{ fontFamily: "Poppins, sans-serif", color: "#2D232E" }}
          >
            Developed a Metal-Insulator-Metal (MIM) based elliptical nanorod plasmonic biosensor using 
            Finite-Difference Time-Domain (FDTD) simulations. Optimized structural parameters 
            (nanorod axes, dielectric slab thickness, and insulator material) to enhance localized 
            surface plasmon resonance. Achieved high sensitivity (212.93 nm/RIU), figure of merit 
            (4.65), and Q-factor (17.035), with superior performance using Al₂O₃ as the insulator. 
            Demonstrated strong field localization and advanced biosensing potential for biochemical 
            detection and environmental monitoring.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex flex-col gap-6">
          <img 
            src={research1} 
            alt="Research Simulation 1"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
          <img 
            src={research2} 
            alt="Research Simulation 2"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}

export default Research
