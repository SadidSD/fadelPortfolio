import React from 'react';

function About() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-montserrat mb-6" style={{color: '#2D232E'}}>About Me</h1>
        <p className="text-base md:text-lg lg:text-xl font-roboto leading-relaxed" style={{color: '#2D232E'}}>
          I'm an Electrical & Electronics Engineer passionate about exploring energy solutions, 
          electronics innovation, and emerging technologies. With a strong foundation in 
          engineering principles, I'm dedicated to creating solutions that make a difference 
          in the world of technology and sustainability.
        </p>
      </div>
    </div>
  );
}

export default About;
