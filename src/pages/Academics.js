import React from 'react'
import { motion } from 'framer-motion'
import BUET from '../pictures/BUET.png'
import RCC from '../pictures/RCC.png'

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function AcademicBox() {
  return (
    <motion.div
      className="px-4 sm:px-8 md:px-16 lg:mx-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col items-center max-w-lg md:max-w-full mx-auto">
        
        {/* Top row: Logo + Info */}
        <motion.div
          className="flex items-center gap-4 mt-10"
          variants={fadeInUp}
        >
          <motion.img
            src={BUET}
            alt="BUET Logo"
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
            variants={fadeInUp}
          />
          <motion.div variants={fadeInUp}>
            <p className="text-sm md:text-base text-gray-600 font-poppins">
              2019 - 2024
            </p>
            <h3 className="text-xl md:text-2xl font-bold font-montserrat">
              Bangladesh University of Engineering and Technology
            </h3>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              Bachelor of Science (B.Sc.) in Electrical and Electronic Engineering
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              CGPA: 3.18 / 4.00
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins">
              Total Credit Hours: 157.5
            </p>
          </motion.div>
        </motion.div>

        {/* Middle row: Courses | Separator | Technical */}
        <div className="flex flex-col md:flex-row w-full mt-10">
          {/* Left side: Key Courses */}
          <motion.div
            className="w-full md:w-1/2 pr-4"
            variants={fadeInLeft}
          >
            <h3 className="text-lg md:text-xl font-semibold mb-4 font-montserrat">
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
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-black mx-6"></div>

          {/* Right side: Technical Expertise */}
          <motion.div
            className="w-full md:w-1/2 pl-4"
            variants={fadeInRight}
          >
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
          </motion.div>
        </div>

        {/* Bottom row: Project Button */}
        <motion.div className="mt-10" variants={fadeInUp}>
          <button
            onClick={() => (window.location.href = '/projects')}
            className="px-6 py-3 rounded-full bg-transparent border-2 border-black text-black hover:bg-black hover:text-white transition-colors duration-200 font-poppins font-medium"
          >
            View Projects
          </button>
        </motion.div>
      </div>

      <hr className="w-full border border-black mt-10" />
    </motion.div>
  )
}

function AcademicBox2() {
  return (
    <motion.div
      className="px-4 sm:px-8 md:px-16 lg:mx-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
    >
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
    </motion.div>
  )
}

function Academics() {
  return (
    <div className="w-full mb-10">
      <motion.p
        className="text-3xl md:text-5xl mt-20 md:mt-32 text-center font-montserrat"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My academics
      </motion.p>
      <motion.hr
        className="border border-black mx-4 sm:mx-8 md:mx-16 lg:mx-36 mt-10 md:mt-20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8 }}
      />

      <AcademicBox />
      <AcademicBox2 />
    </div>
  )
}

export default Academics
