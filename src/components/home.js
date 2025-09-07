import React from 'react'
import fadel from '../pictures/fadelpic.jpg'

function Home() {
  return (
    <div className='min-h-screen flex items-center px-8 md:px-16 lg:px-32 justify-between'>
        <div className='flex flex-col gap-6 '>
            <p className='text-4xl md:text-5xl lg:text-6xl font-montserrat' style={{color: '#2D232E'}}>Fadel Faruk Amio</p>
            <p className='text-lg md:text-xl lg:text-2xl font-roboto'style={{color: '#2D232E'}}>Electrical & Electronics Engineer<br/>
            Exploring energy, electronics & emerging tech</p>
            <div className='flex gap-4 mt-6'>
                <button className='w-32 md:w-40 lg:w-48 border-2  rounded-full p-2 font-montserrat text-lg md:text-xl bg-transparent' style={{ borderColor: '#2D232E', boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.25)' }}>Projects</button>
                <button className='w-32 md:w-40 lg:w-48 border-2  rounded-full p-2 font-montserrat text-lg md:text-xl bg-transparent' style={{ borderColor: '#2D232E', boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.25)' }}>My CV</button>
            </div>

        </div>
        <div className=''>
            <img src={fadel} alt='fadel' className='h-auto rounded-full w-64 md:w-80 lg:w-96 border-2 border-black' />

        </div>
      
    </div>
  )
}

export default Home
