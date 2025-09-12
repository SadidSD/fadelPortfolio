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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mt-10">
        {/* Text Section */}
        <div>
          <h2
            className="text-xl md:text-2xl font-semibold mb-4 italic"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#2D232E" }}
          >
            Undergraduate Thesis: Design and Performance Analysis of Elliptical Nanorod Array Plasmonic Biosensor
          </h2>

          <p
            className="text-base leading-relaxed mb-4"
            style={{ fontFamily: "Poppins, sans-serif", color: "#2D232E" }}
          >
            For my undergraduate thesis, I investigated the design and optimization of a Metal-Insulator-Metal (MIM) elliptical nanorod plasmonic biosensor, which was an introduction of mine into the realm of plasmonics and photonics. The study focused on how nanoscale geometry and material selection influence localized surface plasmon resonance (LSPR), with the goal of enhancing sensitivity for biochemical detection. Using advanced numerical modeling, the work explored different physical dimensions, material configurations, and resonance behaviors to establish an optimized biosensor design.
          </p>

          <ul className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-2 font-poppins">
            <li><strong>Methodology:</strong> Applied Finite-Difference Time-Domain (FDTD) simulations to model electromagnetic wave interactions within the nanorod array.</li>
            <li><strong>Material Comparison:</strong> Evaluated Al₂O₃ and TiO₂ as dielectric insulators, analyzing how refractive index changes impact resonance shifts.</li>
            <li><strong>Parameters Studied:</strong> Varied major/minor axes of the ellipse, slab thickness, central rod inclusion, and periodicity to understand their effects on resonance wavelength and sensitivity.</li>
            <li><strong>Findings:</strong> Achieved sensitivity of 212.93 nm/RIU, FOM of 4.65, and Q-factor of 17.035 with an optimized Al₂O₃-based structure.</li>
            <li><strong>Physical Insights:</strong> Demonstrated strong field localization at nanorod edges, confirming that elliptical geometries outperform circular nanorods in sensing performance.</li>
            <li><strong>Experiments Tried:</strong> Explored different dielectric thicknesses, tested central rod variations (ultimately discarded for negligible effect), and compared circular vs. elliptical nanorod arrays.</li>
            <li><strong>Impact:</strong> Validated the potential of optimized MIM plasmonic structures for next-generation biosensors, particularly in medical diagnostics and environmental monitoring.</li>
          </ul>

          {/* Button placed at the end */}
          <a
            href="https://docs.google.com/presentation/d/11_8cqJYn8cDRZRL3HaJYhNfACrc1NcX9/edit?usp=drivesdk&ouid=109082213126500722372&rtpof=true&sd=true"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-6 py-3 rounded-full border-2 border-themeColor text-themeColor font-montserrat text-lg transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
          >
            View Presentation
          </a>
        </div>

        {/* Image Section */}
        <div className="flex flex-col gap-6">
          <div>
            <img
              src={research1}
              alt="Research Simulation 1"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
            <p className="text-center mt-2 text-gray-700 font-poppins">
              3D view of the array of elliptical and circular nanorods
            </p>
          </div>
          <div>
            <img
              src={research2}
              alt="Research Simulation 2"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
            <p className="text-center mt-2 text-gray-700 font-poppins">
              2D (XZ) view of MIM structure with slab
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Research
