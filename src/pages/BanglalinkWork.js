import React from 'react'
import banglalink from '../pictures/banglalink.png'
import banglalinkPic1 from '../pictures/banglalinkPic1.jpg'
import banglalinkPic2 from '../pictures/banglalinkPic2.jpg'

function BanglalinkWork() {
  return (
    <div className="px-6 md:px-16 lg:px-32 py-12 mt-20 text-center">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <img 
          src={banglalink} 
          alt="Banglalink Logo" 
          className="w-20 h-20 object-contain"
        />
      </div>

      {/* Company Info */}
      <h1 className="text-2xl md:text-3xl font-bold text-themeColor font-montserrat">
        Banglalink Digital Communications Ltd.
      </h1>
      <p className="text-base md:text-lg mt-1 text-themeColor font-poppins">
        Dhaka, Bangladesh
      </p>

      {/* Role */}
      <h2 className="text-lg md:text-xl border border-gray-400 rounded-md px-4 py-2 mt-4 inline-block text-themeColor font-montserrat">
        Digitalyst Intern, Technology Financial Management
      </h2>

      {/* Work Period */}
      <p className="mt-2 text-base text-themeColor font-poppins">
        May 2024 – Aug 2024
      </p>

      {/* Responsibilities */}
      <div className="mt-8 text-left">
        <h3 className="text-lg font-semibold mb-2 text-themeColor font-montserrat">
          Responsibilities:
        </h3>
        <p className="text-sm md:text-base leading-relaxed text-themeColor font-poppins">
          • Assisted the core operational team of Banglalink’s major tower handover project 
          to Summit Towers Ltd. <br/>• Coordinated with internal stakeholders and the legal team 
          and also maintained procedures with Summit’s team. <br/>• Supported documentation, 
          data tracking, vendor management and reporting processes to streamline project workflows. 
          <br/>• Gained hands-on exposure to corporate operations, cross-functional collaboration, 
          and project lifecycle management in a dynamic MNC environment.
        </p>
      </div>

      {/* Work Images */}
      <div className="mt-8 flex gap-10 mt-20">
        <img 
          src={banglalinkPic1} 
          alt="Banglalink Work 1" 
          className="w-full max-w-lg rounded-lg shadow-lg object-cover"
        />
        <img 
          src={banglalinkPic2} 
          alt="Banglalink Work 2" 
          className="w-full max-w-md rounded-lg shadow-lg object-cover"
        />
      </div>
    </div>
  )
}

export default BanglalinkWork
