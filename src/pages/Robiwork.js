import React from 'react'
import robi from '../pictures/robi.png'
import robipic1 from '../pictures/robiPic1.jpg'

function Robiwork() {
  return (
    <div className="px-6 md:px-16 lg:px-32 py-12 mt-20">
      {/* Main Layout: Text Left, Image Right */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-0">
        
        {/* Left Column - Text Content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Logo */}
          <div className="flex justify-center lg:justify-start mb-6">
            <img 
              src={robi} 
              alt="Robi Logo" 
              className="w-20 h-20 object-contain"
            />
          </div>

          {/* Company Info */}
          <h1 className="text-2xl md:text-3xl font-bold text-themeColor font-montserrat">
            Robi Axiata PLC
          </h1>
          <p className="text-base md:text-lg mt-1 text-themeColor font-poppins">
            Dhaka, Bangladesh
          </p>

          {/* Role */}
          <h2 className="text-lg md:text-xl border border-gray-400 rounded-md px-4 py-2 mt-4 inline-block text-themeColor font-montserrat">
            Senior Associate, Technical regulations & Communications
          </h2>

          {/* Work Period */}
          <p className="mt-2 text-base text-themeColor font-poppins">
            February 2025 – Present
          </p>

          {/* Responsibilities */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2 text-themeColor font-montserrat">
              Responsibilities:
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-themeColor font-poppins">
              • Conduct global benchmarking and policy analysis on spectrum pricing, QoS standard and 
              network management, contributing to policy development and advocating for scope extensions 
              aligned with licensing frameworks. <br/>• Manage regulatory interactions, primarily with 
              Bangladesh Telecommunication Regulatory Commission (BTRC), ensuring compliance with all 
              technical licensing and regulatory obligations, while managing and monitoring relevant 
              internal technology teams to ensure adherence to regulatory requirements. <br/>• Ensure 
              accurate calculation and timely submission of network related payments along with monthly 
              and quarterly regulatory reports to BTRC and Axiata group. <br/>• Manage and monitor 
              network infrastructure to ensure optimal performance, reliability, and continuity across 
              all operational systems. <br/>• Derive spectrum charge calculations based on technical 
              data obtained from internal teams, ensure timely payments, and manage any disputes or 
              observations from BTRC by consulting with relevant internal stakeholders. <br/>• Address 
              network-related complaints from the authority, coordinating resolutions with relevant 
              internal teams. <br/>• Represent Robi in government-led telecom projects like TMS and NEIR, 
              advocating for the company’s position and interests based on internal business decisions 
              and strategies. <br/>• Manage the all approval process required from BTRC, and respond to 
              urgent ad-hoc regulatory data requests by providing timely and accurate information.
            </p>
          </div>
        </div>

        {/* Right Column - Work Image */}
        <div className="flex-1 flex justify-center">
          <img 
            src={robipic1} 
            alt="Robi Work" 
            className="w-full max-w-lg rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  )
}

export default Robiwork
