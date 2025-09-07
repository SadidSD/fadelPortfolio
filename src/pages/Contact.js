import React from 'react';

function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-montserrat mb-6" style={{color: '#2D232E'}}>Contact Me</h1>
        <p className="text-base md:text-lg lg:text-xl font-roboto leading-relaxed mb-6" style={{color: '#2D232E'}}>
          Let's connect and discuss opportunities in electrical engineering, 
          energy solutions, or emerging technologies.
        </p>
        <div className="space-y-3">
          <p className="text-base md:text-lg font-roboto" style={{color: '#2D232E'}}>Email: fadel@example.com</p>
          <p className="text-base md:text-lg font-roboto" style={{color: '#2D232E'}}>Phone: +1 (555) 123-4567</p>
          <p className="text-base md:text-lg font-roboto" style={{color: '#2D232E'}}>LinkedIn: linkedin.com/in/fadelfaruk</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
