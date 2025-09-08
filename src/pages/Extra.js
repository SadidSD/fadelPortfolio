import React from 'react';
import zigzag from '../pictures/zigzag.png'
import iscea from '../pictures/iscea.jpg'
import battleOfminds from '../pictures/battleOfminds.png'
import pioneros from '../pictures/pioneros.jpg'

function Extra() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mt-20 mb-16">
          <h1 
            className="text-4xl font-bold mb-4"
            style={{ color: '#2D232E', fontFamily: 'Montserrat, sans-serif' }}
          >
            Extracurricular Activities
          </h1>
          <p 
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#6c757d', fontFamily: 'Poppins, sans-serif' }}
          >
            Beyond academics, these experiences have shaped my skills, perspectives, and personal growth.
          </p>
        </div>

        {/* Timeline Section */}
        <div className="relative">
          {/* Vertical line */}
          <div 
            className="absolute left-1/2 transform -translate-x-1/2 h-full w-1"
            style={{ backgroundColor: '#2D232E' }}
          ></div>
          
          {/* Timeline Items */}
          <div className="space-y-12">
            {/* Item 1 */}
            <div className="flex flex-col md:flex-row items-center md:items-start">
              <div className="md:w-1/2 md:pr-8 mb-4 md:mb-0 order-1 md:order-1">
                <div 
                  className="p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  style={{ border: '2px solid #534B52' }}
                >
                  <h3 
                    className="text-xl font-semibold mt-2 mb-3"
                    style={{ color: '#2D232E', fontFamily: 'Montserrat, sans-serif' }}
                  >
                    BUET Inter-Faculty Debate Championship
                  </h3>
                  <p 
                    className="text-gray-600"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Represented the EEE Faculty in the English British Parliamentary. Reached the final round among top teams with our expertise in structured argumentation, critical analysis of motions, persuasive public speaking, and high-pressure team collaboration.
                  </p>
                </div>
              </div>
              <div className="flex justify-center md:justify-center items-center order-2 md:order-2 mx-4">
                <div 
                  className="w-6 h-6 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: '#2D232E' }}
                ></div>
              </div>
              <div className="md:w-1/2 md:pl-8 order-3 md:order-3"></div>
            </div>

            {/* Item 2 */}
            <div className="flex flex-col md:flex-row items-center md:items-start">
              <div className="md:w-1/2 md:pr-8 order-3 md:order-1"></div>
              <div className="flex justify-center md:justify-center items-center order-2 md:order-2 mx-4">
                <div 
                  className="w-6 h-6 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: '#2D232E' }}
                ></div>
              </div>
              <div className="md:w-1/2 md:pl-8 mb-4 md:mb-0 order-1 md:order-3">
                <div 
                  className="p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  style={{ border: '2px solid #534B52' }}
                >
                  <h3 
                    className="text-xl font-semibold mt-2 mb-3"
                    style={{ color: '#2D232E', fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Rangpur Old Cadets Association (ROCA)
                  </h3>
                  <p 
                    className="text-gray-600"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Volunteered for the Souvenir and Reception team of 7th Reunion of Rangpur Old Cadets Association.
                  </p>
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col md:flex-row items-center md:items-start">
              <div className="md:w-1/2 md:pr-8 mb-4 md:mb-0 order-1 md:order-1">
                <div 
                  className="p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  style={{ border: '2px solid #534B52' }}
                >
                  <h3 
                    className="text-xl font-semibold mt-2 mb-3"
                    style={{ color: '#2D232E', fontFamily: 'Montserrat, sans-serif' }}
                  >
                    EEE Day 2024
                  </h3>
                  <p 
                    className="text-gray-600"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Served as a core management team member for EEE Day 2024, successfully organizing key events including the Job Seminar and Career Talk Session in collaboration with industry leaders such as BAT Bangladesh, Huawei, Grameenphone, and Fiber@Home.
                  </p>
                </div>
              </div>
              <div className="flex justify-center md:justify-center items-center order-2 md:order-2 mx-4">
                <div 
                  className="w-6 h-6 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: '#2D232E' }}
                ></div>
              </div>
              <div className="md:w-1/2 md:pl-8 order-3 md:order-3"></div>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col md:flex-row items-center md:items-start">
              <div className="md:w-1/2 md:pr-8 order-3 md:order-1"></div>
              <div className="flex justify-center md:justify-center items-center order-2 md:order-2 mx-4">
                <div 
                  className="w-6 h-6 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: '#2D232E' }}
                ></div>
              </div>
              <div className="md:w-1/2 md:pl-8 mb-4 md:mb-0 order-1 md:order-3">
                <div 
                  className="p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  style={{ border: '2px solid #534B52' }}
                >
                  <h3 
                    className="text-xl font-semibold mt-2 mb-3"
                    style={{ color: '#2D232E', fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Inter Hall Basketball Championship
                  </h3>
                  <p 
                    className="text-gray-600"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Managed and led my hall basketball team to achieve runner-up position in the Inter-Hall Championship 2023.
                  </p>
                </div>
              </div>
            </div>

            {/* Item 5 */}
            <div className="flex flex-col md:flex-row items-center md:items-start">
              <div className="md:w-1/2 md:pr-8 mb-4 md:mb-0 order-1 md:order-1">
                <div 
                  className="p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  style={{ border: '2px solid #534B52' }}
                >
                  <h3 
                    className="text-xl font-semibold mt-2 mb-3"
                    style={{ color: '#2D232E', fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Mentoring & Tutoring
                  </h3>
                  <p 
                    className="text-gray-600"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Tutored students at a higher secondary level in math, physics, and chemistry. Teaching experience in a coaching center. Counseled, guided, and encouraged mentees during university admission tests.
                  </p>
                </div>
              </div>
              <div className="flex justify-center md:justify-center items-center order-2 md:order-2 mx-4">
                <div 
                  className="w-6 h-6 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: '#2D232E' }}
                ></div>
              </div>
              <div className="md:w-1/2 md:pl-8 order-3 md:order-3"></div>
            </div>
          </div>
        </div>
      </div>

      <div className='w-full flex flex-col relative '>
        <p className='text-center text-5xl text-montserrat mt-40'>Awards</p>
        <div className='absolute mt-60 mx-auto w-full flex flex-col items-center'>
          <img src={zigzag}  alt="" />
        </div>  
        <div className='mx-36 mt-80 justify-between flex z-10'> 
           <img src={iscea} className='w-700px rounded-3xl ' alt="" />
           <div className='w-4/12 mt-8 space-y-5'>
            <p className='text-5xl font-montserrat'>ISCEA PTAK Prize</p>
            <p className='font-poppins text-xl'>Awarded scholsrship for CSCA program as a recognition of potential to be a future leader in Supply Chain</p>
           </div>
        </div>
        <div className='mx-36 mt-40 justify-between flex z-10'>
            <div className='w-4/12 mt-36 space-y-5'>
                <p className='text-5xl font-montserrat'>Battle of Minds 2023 </p>
                <p className='font-poppins text-xl'>Case solving competition by BAT. Participated with a technology driven product and reached the Bootcamp round.</p>
            </div>
            <img src={battleOfminds} alt="" className='w-500px' />
        </div>
        <div className='mx-36 mt-40 justify-between flex z-10'>
          <img src={pioneros} className='rounded-3xl' alt="" />
          <div className='w-4/12 mt-8 space-y-5'>
                <p className='text-5xl font-montserrat'>3.	Pioneros 4.0 </p>
                <p className='font-poppins text-xl'>Finalist of Pioneros 4.0- flagship case solving competition by BUET Entrepreneurship Development Club.</p>
            </div>

        </div>
      </div>
    </div>
  );
}

export default Extra;
