import React from 'react'
import fadel from '../pictures/fadelpic.jpg'
import facebook from '../pictures/facebook.png'
import email from '../pictures/email.png'
import linkedin from '../pictures/linkedin.png'

function Home() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center mt-20 md:mt-0 md:justify-between px-6 md:px-12 lg:px-36 py-10 gap-12">
      
      {/* Right side - Image (on top in mobile) */}
      <div className="order-1 lg:order-2 flex justify-center w-full lg:w-auto">
        <img
          src={fadel}
          alt="fadel"
          className="w-48 sm:w-60 md:w-80 lg:w-500px rounded-full border-2 border-themeColor object-cover"
        />
      </div>

      {/* Left side */}
      <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-6 text-center lg:text-left w-6/12">
        <p className="text-4xl md:text-5xl lg:text-6xl font-montserrat text-themeColor">
          Fadel Faruk 
        </p>
        <p className="text-lg md:text-xl lg:text-2xl font-roboto text-themeColor">
        An Electrical and Electronic Engineering graduate from Bangladesh University of Engineering and Technology (BUET). Currently I am working for Robi Axiata PLC., second largest mobile operator in the country. With a strong foundation in technology and industry experience, I constantly strive to grow both personally and professionally, guided by a simple mantra: 'Driven to excel, diligent in effort, adaptable to every challenge.'
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <a
            href="mailto:fadelfaruk1864@gmail.com"
            className="w-40 md:w-48 lg:w-60 border-2 border-themeColor rounded-full px-6 py-3 font-montserrat text-lg md:text-xl bg-transparent text-center transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
          >
            Contact
          </a>
          <a
            href="https://drive.google.com/file/d/1j78e1rBoakk9E5yI0I3NkWvwenQ_srrJ/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="w-40 md:w-48 lg:w-60 border-2 border-themeColor rounded-full px-6 py-3 font-montserrat text-lg md:text-xl bg-transparent text-center transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
          >
            My CV
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-10 mt-10 ml-20">
          <a
            href="https://www.facebook.com/fadel.faruk.amio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={facebook}
              alt="facebook"
              className="w-8 md:w-10 lg:w-12 cursor-pointer transition transform duration-300 hover:scale-125"
            />
          </a>
          <a href="mailto:fadelfaruk1864@gmail.com">
            <img
              src={email}
              alt="email"
              className="w-8 md:w-10 lg:w-12 cursor-pointer transition transform duration-300 hover:scale-125"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/md-fadel-faruk-csca%E2%84%A2-1365b01a9/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={linkedin}
              alt="linkedin"
              className="w-8 md:w-10 lg:w-12 cursor-pointer transition transform duration-300 hover:scale-125"
            />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home
