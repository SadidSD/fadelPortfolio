import React from 'react';

function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-montserrat mb-6" style={{color: '#2D232E'}}>Contact Me</h1>
        <p className="text-lg md:text-xl lg:text-2xl font-roboto leading-relaxed mb-6" style={{color: '#2D232E'}}>
          Let's connect and discuss opportunities in electrical engineering, 
          energy solutions, or emerging technologies.
        </p>
        <div className="space-y-4">
          <p className="text-lg md:text-xl font-roboto" style={{color: '#2D232E'}}>Email: fadel@example.com</p>
          <p className="text-lg md:text-xl font-roboto" style={{color: '#2D232E'}}>Phone: +1 (555) 123-4567</p>
          <p className="text-lg md:text-xl font-roboto" style={{color: '#2D232E'}}>LinkedIn: linkedin.com/in/fadelfaruk</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
