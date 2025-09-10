import React from 'react';
import { motion } from 'framer-motion';
import BUET from '../pictures/BUET.png';
import RCC from '../pictures/RCC.png';

// Faster animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,  // Reduced from 0.3
      staggerChildren: 0.1  // Reduced from 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },  // Reduced y from 20
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.3,  // Reduced from 0.5
      ease: "easeOut"
    }
  }
};

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4  // Reduced from 0.7
    }
  }
};

function AcademicBox() {
  return (
    <motion.div 
      className="px-4 sm:px-8 md:px-16 lg:mx-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}  // Reduced amount from 0.3
      variants={containerVariants}
    >
      <div className="flex flex-col md:flex-row max-w-lg md:max-w-full mx-auto">
        {/* Left side */}
        <div className="w-full md:w-1/2 mt-10 flex gap-4">
          <motion.img
            src={BUET}
            alt="BUET Logo"
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
            variants={itemVariants}
          />
          <motion.div className="flex-1" variants={itemVariants}>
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
          </motion.div>
          <motion.div 
            className="hidden md:flex h-16 mt-10 mr-5"
            variants={itemVariants}
          >
            <motion.button
              onClick={() => (window.location.href = '/projects')}
              className="px-6 py-3 rounded-full bg-transparent border-2 border-black text-black hover:bg-black hover:text-white transition-colors duration-200 font-poppins font-medium"
              whileHover={{ 
                scale: 1.03,  // Reduced from 1.05
                transition: { duration: 0.1 }  // Reduced from 0.2
              }}
              whileTap={{ scale: 0.97 }}  // Reduced from 0.95
            >
              View Projects
            </motion.button>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div 
          className="hidden md:block w-px bg-black my-5"
          variants={itemVariants}
        ></motion.div>

        {/* Right side */}
        <motion.div 
          className="w-full md:w-1/2 mt-6 md:mt-10 md:ml-10 mb-5"
          variants={containerVariants}
        >
          <motion.h3 
            className="text-lg md:text-xl font-semibold mb-4 font-montserrat"
            variants={itemVariants}
          >
            Technical Expertise:
          </motion.h3>
          <motion.ul 
            className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-2 font-poppins"
            variants={containerVariants}
          >
            <motion.li variants={itemVariants}>
              <span className="font-semibold font-montserrat">
                Programming Languages:
              </span>{' '}
              Python, Matlab, Verilog HDL, C, C++, SQL, LaTeX
            </motion.li>
            <motion.li variants={itemVariants}>
              <span className="font-semibold font-montserrat">
                Simulation Softwares:
              </span>{' '}
              Matlab Simulink, COMSOL Multiphysics, ANSYS Lumerical (FDTD, MODE,
              CHARGE, INTERCONNECT), Proteus, PSAF
            </motion.li>
            <motion.li variants={itemVariants}>
              <span className="font-semibold font-montserrat">Other Tools:</span>{' '}
              Microsoft Office Suite, Power Automate, AutoCAD, Power BI, Google
              Data Studio
            </motion.li>
          </motion.ul>

          {/* Key Courses Taken */}
          <motion.h3 
            className="text-lg md:text-xl font-semibold mt-6 mb-4 font-montserrat"
            variants={itemVariants}
          >
            Key Courses Taken:
          </motion.h3>
          <motion.ul 
            className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-1 font-poppins"
            variants={containerVariants}
          >
            {[
              "Processing and Fabrication Technology",
              "Microprocessor and Embedded System",
              "Optical Communication",
              "Digital Electronics",
              "Electrical Properties of Materials",
              "Solid State Device",
              "Power Electronics",
              "Control System I",
              "Digital Signal Processing I",
              "Engineering Electromagnetics",
              "Microwave Engineering",
              "Robotics and Automation",
              "Continuous Signals and Linear Systems"
            ].map((course, index) => (
              <motion.li key={index} variants={itemVariants}>
                {course}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      <motion.hr 
        className="w-full border border-black mt-4 md:mt-0"
        variants={fadeInVariants}
      />
    </motion.div>
  )
}

function AcademicBox2() {
  return (
    <motion.div 
      className="px-4 sm:px-8 md:px-16 lg:mx-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}  // Reduced amount from 0.3
      variants={containerVariants}
    >
      <div className="flex flex-col md:flex-row max-w-lg md:max-w-full mx-auto">
        {/* Left side */}
        <div className="w-full md:w-1/2 mt-10 flex gap-4">
          <motion.img
            src={RCC}
            alt="RCC Logo"
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
            variants={itemVariants}
          />
          <motion.div variants={itemVariants}>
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
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div 
          className="hidden md:block w-px bg-black my-5"
          variants={itemVariants}
        ></motion.div>

        {/* Right side */}
        <motion.div 
          className="w-full md:w-1/2 mt-6 md:mt-10 md:ml-10 mb-5"
          variants={containerVariants}
        >
          <motion.h3 
            className="text-lg md:text-xl font-semibold mb-4 font-montserrat"
            variants={itemVariants}
          >
            Participations:
          </motion.h3>
          <motion.ul 
            className="list-disc list-inside text-base md:text-lg text-gray-700 space-y-2 font-poppins"
            variants={containerVariants}
          >
            {[
              "Inter House Football Championship",
              "Indoor Games Competition",
              "Basketball Championship",
              "Debate Competition",
              "Public Speaking"
            ].map((activity, index) => (
              <motion.li key={index} variants={itemVariants}>
                {activity}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      <motion.hr 
        className="w-full border border-black mt-4 md:mt-0"
        variants={fadeInVariants}
      />
    </motion.div>
  )
}

function Academics() {
  return (
    <motion.div 
      className="w-full mb-20 overflow-x-hidden overflow-y-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}  // Reduced from 0.5
    >
      <motion.p 
        className="text-3xl md:text-5xl mt-20 md:mt-32 text-center font-montserrat"
        initial={{ y: -15, opacity: 0 }}  // Reduced y from -20
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}  // Reduced duration from 0.7, delay from 0.2
      >
        My academics
      </motion.p>
      <motion.hr 
        className="border border-black mx-4 sm:mx-8 md:mx-16 lg:mx-36 mt-10 md:mt-20"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 0.5, delay: 0.2 }}  // Reduced duration from 0.8
      />

      <AcademicBox />
      <AcademicBox2 />
    </motion.div>
  )
}

export default Academics;