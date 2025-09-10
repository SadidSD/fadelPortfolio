import React from 'react'
import BUET from '../pictures/BUET.png'
import RCC from '../pictures/RCC.png'

function AcademicBox() {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:mx-36">
      <div className="flex flex-col md:flex-row max-w-lg md:max-w-full mx-auto">
        {/* Left side */}
        <div className="w-full md:w-1/2 mt-10 flex gap-4">
          <img
            src={BUET}
            alt="BUET Logo"
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
          />
          <div className="flex-1">
            <p className="text-sm md:text-base text-gray-600 font-poppins">
              7-10-2020
            </p>
            <h3 className="text-xl md:text-2xl font-bold font-montserrat">
            Bangladesh University of Engineering and Technology
            </h3>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              Electrical and Electronic Engineering
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              CGPA: 3.18 / 4.00
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              Total Credit Hours: 157.5
            </p>
          </div>
          <div className="hidden md:flex h-16 mt-10 mr-5">
            <button
              onClick={() => (window.location.href = '/projects')}
              className="px-6 py-3 rounded-full bg-transparent border-2 border-black text-black hover:bg-black hover:text-white transition-colors duration-200 font-poppins font-medium"
            >
              View Projects
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-black my-5"></div>

        {/* Right side */}
        <div className="w-full md:w-1/2 mt-6 md:mt-10 md:ml-10 mb-5">
          <h3 className="text-lg md:text-xl font-semibold mb-4 font-montserrat">
            Technical Expertise:
          </h3>
          <ul className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-2 font-poppins">
            <li>
              <span className="font-semibold font-montserrat">
                Programming Languages:
              </span>{' '}
              Python, Matlab, Verilog HDL, C, C++, SQL, LaTeX
            </li>
            <li>
              <span className="font-semibold font-montserrat">
                Simulation Softwares:
              </span>{' '}
              Matlab Simulink, COMSOL Multiphysics, ANSYS Lumerical (FDTD, MODE,
              CHARGE, INTERCONNECT), Proteus, PSAF
            </li>
            <li>
              <span className="font-semibold font-montserrat">Other Tools:</span>{' '}
              Microsoft Office Suite, Power Automate, AutoCAD, Power BI, Google
              Data Studio
            </li>
          </ul>

          {/* Key Courses Taken */}
          <h3 className="text-lg md:text-xl font-semibold mt-6 mb-4 font-montserrat">
            Key Courses Taken:
          </h3>
          <ul className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-1 font-poppins">
            <li>Processing and Fabrication Technology</li>
            <li>Microprocessor and Embedded System</li>
            <li>Optical Communication</li>
            <li>Digital Electronics</li>
            <li>Electrical Properties of Materials</li>
            <li>Solid State Device</li>
            <li>Power Electronics</li>
            <li>Control System I</li>
            <li>Digital Signal Processing I</li>
            <li>Engineering Electromagnetics</li>
            <li>Microwave Engineering</li>
            <li>Robotics and Automation</li>
            <li>Continuous Signals and Linear Systems</li>
          </ul>
        </div>
      </div>

      <hr className="w-full border border-black mt-4 md:mt-0" />
    </div>
  )
}

function AcademicBox2() {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:mx-36">
      <div className="flex flex-col md:flex-row max-w-lg md:max-w-full mx-auto">
        {/* Left side */}
        <div className="w-full md:w-1/2 mt-10 flex gap-4">
          <img
            src={RCC}
            alt="RCC Logo"
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
          />
          <div>
            <p className="text-sm md:text-base text-gray-600 font-poppins">
              2012 - 2018
            </p>
            <h3 className="text-xl md:text-2xl font-bold font-montserrat">
              Rangpur Cadet College
            </h3>
            
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              Higher Secondary Certificate
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              GPA 5.00/5.00 with Board Merit Scholarship
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              Secondary School Certificate — GPA 5.00/5.00
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-black my-5"></div>

        {/* Right side */}
        <div className="w-full md:w-1/2 mt-6 md:mt-10 md:ml-10 mb-5">
          <h3 className="text-lg md:text-xl font-semibold mb-4 font-montserrat">
            Participations:
          </h3>
          <ul className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-2 font-poppins">
            <li>Inter House Football Championship</li>
            <li>Indoor Games Competition</li>
            <li>Basketball Championship</li>
            <li>Debate Competition</li>
            <li>Public Speaking</li>
          </ul>
        </div>
      </div>

      <hr className="w-full border border-black mt-4 md:mt-0" />
    </div>
  )
}

function Academics() {
  return (
    <div className="w-full">
      <p className="text-3xl md:text-5xl mt-20 md:mt-32 text-center font-montserrat">
        My academics
      </p>
      <hr className="border border-black mx-4 sm:mx-8 md:mx-16 lg:mx-36 mt-10 md:mt-20" />

      <AcademicBox />
      <AcademicBox2 />
    </div>
  )
}

export default Academics
