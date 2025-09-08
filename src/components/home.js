import React from 'react'
import fadel from '../pictures/fadelpic.jpg'

function Home() {
  return (
    <div className='min-h-screen flex items-center px-8 md:px-16 lg:px-40 justify-between'>
        <div className='flex flex-col gap-7 '>
            <p className='text-5xl md:text-6xl lg:text-7xl font-montserrat' style={{color: '#2D232E'}}>Fadel Faruk Amio</p>
            <p className='text-xl md:text-2xl lg:text-3xl font-roboto' style={{color: '#2D232E'}}>Electrical & Electronics Engineer<br/>
            Exploring energy, electronics & emerging tech</p>
            <div className='flex gap-5 mt-7'>
                <button className='w-36 md:w-44 lg:w-52 border-2  rounded-full p-3 font-montserrat text-xl md:text-2xl bg-transparent' style={{ borderColor: '#2D232E', boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.25)' }}>Projects</button>
                <button className='w-36 md:w-44 lg:w-52 border-2  rounded-full p-3 font-montserrat text-xl md:text-2xl bg-transparent' style={{ borderColor: '#2D232E', boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.25)' }}>My CV</button>
            </div>

        </div>
        <div className=''>
            <img src={fadel} alt='fadel' className='h-auto rounded-full w-72 md:w-96 lg:w-500px border-2 border-black' />

        </div>
      
    </div>
  )
}

export default Home
