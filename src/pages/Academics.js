import React from 'react'
import BUET from '../pictures/BUET.png'
import RCC from '../pictures/RCC.png' // Add your Rangpur Cadet College logo image here

function AcademicBox() {
  return (
    <div className="mx-36">
      <div className="flex">
        {/* Left side */}
        <div className="w-1/2 mt-10 flex gap-4">
          <img
            src={BUET}
            alt="BUET Logo"
            className="w-20 h-20 object-contain"
          />
          <div>
            <p className="text-base text-gray-600 font-poppins">7-10-2020</p>
            <h3 className="text-2xl font-bold font-montserrat">BUET</h3>
            <p className="text-lg text-gray-700 font-poppins">
              Electrical and Electronic Engineering
            </p>
            <p className="text-lg text-gray-700 font-poppins">
              CGPA: 3.18 / 4.00
            </p>
            <p className="text-lg text-gray-700 font-poppins">
              Total Credit Hours: 157.5
            </p>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="w-px bg-black my-5"></div>

        {/* Right side */}
        <div className="w-1/2 mt-10 ml-10 mb-5">
          <h3 className="text-xl font-semibold mb-4 font-montserrat">
            Technical Expertise:
          </h3>
          <ul className="list-disc list-inside text-lg text-gray-700 space-y-2 font-poppins">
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
        </div>
      </div>

      {/* Horizontal Divider */}
      <hr className="w-full border-1 border-black mt-0" />
    </div>
  )
}

function AcademicBox2() {
  return (
    <div className="mx-36">
      <div className="flex">
        {/* Left side */}
        <div className="w-1/2 mt-10 flex gap-4">
          <img
            src={RCC}
            alt="RCC Logo"
            className="w-20 h-20 object-contain"
          />
          <div>
            <h3 className="text-2xl font-bold font-montserrat">
              Rangpur Cadet College
            </h3>
            <p className="text-base text-gray-600 font-poppins">2012 - 2018</p>
            <p className="text-lg text-gray-700 font-poppins">
              Higher Secondary Certificate
            </p>
            <p className="text-lg text-gray-700 font-poppins">
              GPA 5.00/5.00 with Board Merit Scholarship
            </p>
            <p className="text-lg text-gray-700 font-poppins">
              Secondary School Certificate — GPA 5.00/5.00
            </p>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="w-px bg-black my-5"></div>

        {/* Right side */}
        <div className="w-1/2 mt-10 ml-10 mb-5">
          <h3 className="text-xl font-semibold mb-4 font-montserrat">
            Participations:
          </h3>
          <ul className="list-disc list-inside text-lg text-gray-700 space-y-2 font-poppins">
            <li>Inter House Football Championship</li>
            <li>Indoor Games Competition</li>
            <li>Basketball Championship</li>
            <li>Debate Competition</li>
            <li>Public Speaking</li>
          </ul>
        </div>
      </div>

      {/* Horizontal Divider */}
      <hr className="w-full border-1 border-black mt-0" />
    </div>
  )
}

function Academics() {
  return (
    <div className="w-full">
      <p className="text-5xl mt-32 text-center font-montserrat">My academics</p>
      <hr className="border-1 border-black mx-36 mt-20" />

      {/* First box */}
      <AcademicBox />

      {/* Second box */}
      <AcademicBox2 />
    </div>
  )
}

export default Academics
