import React from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom' // 👈 import Link
import robi from '../pictures/robi.png'
import banglalink from '../pictures/banglalink.png'

function WorkExperienceBox({ logo, company, location, role, duration, link }) {
  return (
    <div className="mx-4 md:mx-36"> {/* Smaller margin on mobile */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-10 gap-4 md:gap-0">
        {/* Left side */}
        <div className="flex gap-4 md:gap-4 items-start md:items-center">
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
        <Link to={link}>
          <div className="w-14 h-14 flex items-center justify-center rounded-full border border-black transition-all duration-300 hover:bg-black group cursor-pointer">
            <ArrowRight className="w-8 h-8 text-black transition-transform duration-300 group-hover:text-white group-hover:translate-x-1" />
          </div>
        </Link>
      </div>

      {/* Horizontal Divider */}
      <hr className="w-full border-1 border-black mt-6" />
    </div>
  )
}

function Work() {
  return (
    <div>
      <p className="text-center text-4xl sm:text-5xl font-montserrat mt-28">
        Work Experiences
      </p>
      <hr className="border-1 border-black mx-4 md:mx-36 mt-10" />

      {/* Work Experience 1 */}
      <WorkExperienceBox
        logo={robi}
        company="Robi Axiata PLC"
        location="Dhaka, Bangladesh"
        role="Senior Associate, Technical Regulations & Communications"
        duration="February 2025 – Present"
        link="/robi"
      />

      {/* Work Experience 2 */}
      <WorkExperienceBox
        logo={banglalink}
        company="Banglalink Digital Communications Ltd."
        location="Dhaka, Bangladesh"
        role="Digitalyst Intern, Technology Financial Management"
        duration="May 2024 – Aug 2024"
        link="/banglalink"
      />
    </div>
  )
}

export default Work
