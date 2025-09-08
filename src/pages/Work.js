import React from 'react'
import { ArrowRight } from 'lucide-react'
import robi from '../pictures/robi.png'
import banglalink from '../pictures/banglalink.png' // <-- Add Banglalink logo image

function WorkExperienceBox({ logo, company, location, role, duration }) {
  return (
    <div className="mx-36">
      <div className="flex justify-between items-center mt-10">
        {/* Left side */}
        <div className="flex gap-4">
          <img
            src={logo}
            alt={`${company} Logo`}
            className="w-20 h-20 object-contain"
          />
          <div>
            <h3 className="text-2xl font-bold font-montserrat">{company}</h3>
            <p className="text-lg text-gray-700 font-poppins">{location}</p>
            <p className="text-lg text-gray-700 font-poppins">{role}</p>
            <p className="text-base text-gray-600 font-poppins">{duration}</p>
          </div>
        </div>

        {/* Right side - Circle with Arrow */}
        <div className="flex items-center">
          <div className="w-14 mr-20 h-14 flex items-center justify-center rounded-full border border-black transition-all duration-300 hover:bg-black group cursor-pointer">
            <ArrowRight className="w-8 h-8 text-black transition-transform duration-300 group-hover:text-white group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* Horizontal Divider */}
      <hr className="w-full border-1 border-black mt-6" />
    </div>
  )
}

function Work() {
  return (
    <div>
      <p className="text-center text-5xl font-montserrat mt-28">
        Work Experiences
      </p>
      <hr className="border-1 border-black mx-36 mt-10" />

      {/* Work Experience 1 */}
      <WorkExperienceBox
        logo={robi}
        company="Robi Axiata PLC"
        location="Dhaka, Bangladesh"
        role="Senior Associate, Technical Regulations & Communications"
        duration="February 2025 – Present"
      />

      {/* Work Experience 2 */}
      <WorkExperienceBox
        logo={banglalink}
        company="Banglalink Digital Communications Ltd."
        location="Dhaka, Bangladesh"
        role="Digitalyst Intern, Technology Financial Management"
        duration="May 2024 – Aug 2024"
      />
    </div>
  )
}

export default Work
